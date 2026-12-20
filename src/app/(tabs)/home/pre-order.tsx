import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { Screen } from '@/components/screen';
import { Stepper } from '@/components/stepper';
import { colors, font, spacing } from '@/constants/theme';
import { otherGuestsBookings } from '@/data/busy-slots';
import { findMenuItem } from '@/data/menu';
import { formatUzs } from '@/models/money';
import { canPreOrder, cookingStartTime, subtotal, total } from '@/models/pre-order';
import { formatDate, nextDays } from '@/models/time';
import { createBooking } from '@/services/booking-service';
import { useBookingDraft } from '@/state/booking-draft';
import { useBookings } from '@/state/bookings';

// Pre-order: chosen dishes, quantities, total in UZS, and "Confirm booking".
export default function PreOrderScreen() {
  const router = useRouter();
  const { slot, items, setQuantity, clear } = useBookingDraft();
  const { bookings, addBooking } = useBookings();
  const [error, setError] = useState('');

  if (!slot) {
    return (
      <Screen>
        <Text style={styles.text}>Please choose a date and time first.</Text>
        <BigButton label="Book a table" onPress={() => router.replace('/home/book')} />
      </Screen>
    );
  }

  const preOrderAllowed = canPreOrder(slot.date, slot.time);
  const chosen = preOrderAllowed ? items : [];
  const preOrder = { createdAt: '', items: chosen };

  function confirmBooking() {
    if (!slot) return;
    const all = [...otherGuestsBookings(nextDays(7)), ...bookings];
    const booking = createBooking(slot.customer, slot.tableNumber, slot.date, slot.time, slot.guests, chosen, all);
    if (!booking) {
      setError('Sorry, this table was just taken. Please choose another time.');
      return;
    }
    addBooking(booking);
    clear();
    router.replace({ pathname: '/home/confirmed', params: { id: booking.id } });
  }

  return (
    <Screen>
      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>
          {formatDate(slot.date)} · {slot.time}
        </Text>
        <Text style={styles.text}>
          {slot.guests} {slot.guests === 1 ? 'guest' : 'guests'} · Table {slot.tableNumber} ✓
        </Text>
      </View>

      {!preOrderAllowed && (
        <View style={styles.warning}>
          <Text style={styles.text}>
            Pre-orders must reach the kitchen at least 2 hours before your visit, so you can order your dishes at the
            restaurant. You can still book the table.
          </Text>
        </View>
      )}

      {preOrderAllowed && (
        <>
          <Text style={styles.heading}>Your dishes</Text>
          {chosen.length === 0 && (
            <Text style={styles.muted}>No dishes yet. Order now and your food will be ready when you arrive.</Text>
          )}
          {chosen.map((item) => {
            const menuItem = findMenuItem(item.menuItemId);
            return (
              <View key={item.menuItemId} style={styles.itemRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemName}>
                    {menuItem?.photo} {menuItem?.name}
                  </Text>
                  <Text style={styles.itemPrice}>{formatUzs(subtotal(item))}</Text>
                </View>
                <Stepper value={item.quantity} min={0} max={20} onChange={(n) => setQuantity(item.menuItemId, n)} />
              </View>
            );
          })}
          <BigButton label="+ Add dishes from menu" variant="secondary" onPress={() => router.navigate('/menu')} />

          {chosen.length > 0 && (
            <View style={styles.totalBox}>
              <Text style={styles.total}>Total: {formatUzs(total(preOrder))}</Text>
              <Text style={styles.muted}>
                The kitchen starts cooking at {cookingStartTime(preOrder, slot.time)}, your food is ready at {slot.time}.
              </Text>
            </View>
          )}
        </>
      )}

      <BigButton label="Confirm booking" onPress={confirmBooking} />
      {error !== '' && <Text style={styles.error}>{error}</Text>}
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: {
    backgroundColor: colors.successLight,
    borderColor: colors.success,
    borderWidth: 2,
    borderRadius: 14,
    padding: spacing.m,
  },
  summaryTitle: { fontSize: font.large, fontWeight: 'bold', color: colors.text },
  warning: {
    backgroundColor: colors.accentLight,
    borderColor: colors.accent,
    borderWidth: 2,
    borderRadius: 14,
    padding: spacing.m,
    marginTop: spacing.m,
  },
  heading: { fontSize: font.large, fontWeight: 'bold', color: colors.text, marginTop: spacing.l, marginBottom: spacing.s },
  text: { fontSize: font.body, color: colors.text, lineHeight: 26 },
  muted: { fontSize: font.small + 1, color: colors.muted, lineHeight: 22, marginBottom: spacing.s },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: spacing.s,
    paddingLeft: spacing.m,
    marginBottom: spacing.s,
  },
  itemName: { fontSize: font.body, fontWeight: 'bold', color: colors.text },
  itemPrice: { fontSize: font.body, color: colors.primary, marginTop: 2 },
  totalBox: { borderTopWidth: 2, borderTopColor: colors.text, marginTop: spacing.m, paddingTop: spacing.m, marginBottom: spacing.s },
  total: { fontSize: font.title, fontWeight: 'bold', color: colors.text, marginBottom: spacing.xs },
  error: { fontSize: font.body, color: colors.danger, fontWeight: 'bold', marginTop: spacing.s },
});
