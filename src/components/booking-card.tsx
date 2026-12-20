import { StyleSheet, Text, View } from 'react-native';

import { colors, font, spacing } from '@/constants/theme';
import { findMenuItem } from '@/data/menu';
import { formatUzs } from '@/models/money';
import { cookingStartTime, total } from '@/models/pre-order';
import { formatDate } from '@/models/time';
import { Booking } from '@/models/types';

// Summary of one booking: when, how many guests, table, dishes and total.
export function BookingCard({ booking, showStatus = false }: { booking: Booking; showStatus?: boolean }) {
  const preOrder = booking.preOrder;
  return (
    <View style={[styles.card, booking.status === 'cancelled' && styles.cancelled]}>
      <Text style={styles.when}>
        {formatDate(booking.date)} · {booking.time}
      </Text>
      <Text style={styles.line}>
        {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'} · Table {booking.tableNumber}
      </Text>
      <Text style={styles.line}>No. {booking.confirmationNo} · {booking.customer.name}</Text>
      {showStatus && (
        <Text style={[styles.status, booking.status === 'cancelled' ? styles.statusCancelled : styles.statusOk]}>
          {booking.status.toUpperCase()}
        </Text>
      )}

      {preOrder ? (
        <View style={styles.dishes}>
          {preOrder.items.map((item) => (
            <Text key={item.menuItemId} style={styles.line}>
              {item.quantity} × {findMenuItem(item.menuItemId)?.name}
            </Text>
          ))}
          <Text style={styles.total}>Total: {formatUzs(total(preOrder))}</Text>
          {booking.status !== 'cancelled' && (
            <Text style={styles.muted}>Kitchen starts cooking at {cookingStartTime(preOrder, booking.time)}</Text>
          )}
        </View>
      ) : (
        <Text style={styles.muted}>No pre-order</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.m,
    gap: 2,
  },
  cancelled: { opacity: 0.6 },
  when: { fontSize: font.large, fontWeight: 'bold', color: colors.text },
  line: { fontSize: font.body, color: colors.text },
  muted: { fontSize: font.small, color: colors.muted, marginTop: spacing.xs },
  dishes: { marginTop: spacing.s, paddingTop: spacing.s, borderTopWidth: 1, borderTopColor: colors.border },
  total: { fontSize: font.body, fontWeight: 'bold', color: colors.primary, marginTop: spacing.xs },
  status: { fontSize: font.small, fontWeight: 'bold', marginTop: spacing.xs, alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, overflow: 'hidden' },
  statusOk: { backgroundColor: colors.successLight, color: colors.success },
  statusCancelled: { backgroundColor: colors.dangerLight, color: colors.danger },
});
