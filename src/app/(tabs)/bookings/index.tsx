import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { BookingCard } from '@/components/booking-card';
import { Screen } from '@/components/screen';
import { colors, font, spacing } from '@/constants/theme';
import { isInPast, toDateTime } from '@/models/time';
import { Booking } from '@/models/types';
import { useBookings } from '@/state/bookings';

function isUpcoming(b: Booking): boolean {
  return b.status !== 'cancelled' && !isInPast(b.date, b.time);
}

// Upcoming bookings first (soonest at the top), then past and cancelled ones.
function sortBookings(bookings: Booking[]): Booking[] {
  const time = (b: Booking) => toDateTime(b.date, b.time).getTime();
  const upcoming = bookings.filter(isUpcoming).sort((a, b) => time(a) - time(b));
  const others = bookings.filter((b) => !isUpcoming(b)).sort((a, b) => time(b) - time(a));
  return [...upcoming, ...others];
}

// My Bookings: every booking with its status, and "Cancel booking".
export default function MyBookingsScreen() {
  const router = useRouter();
  const { bookings, loaded, cancelBooking } = useBookings();
  const [askingId, setAskingId] = useState<string | null>(null);

  if (!loaded) {
    return (
      <Screen>
        <Text style={styles.empty}>Loading…</Text>
      </Screen>
    );
  }

  if (bookings.length === 0) {
    return (
      <Screen>
        <Text style={styles.empty}>You have no bookings yet.</Text>
        <BigButton label="Book a table" onPress={() => router.navigate('/home/book')} />
      </Screen>
    );
  }

  return (
    <Screen>
      {sortBookings(bookings).map((booking) => (
        <View key={booking.id} style={styles.item}>
          <BookingCard booking={booking} showStatus />

          {isUpcoming(booking) && askingId !== booking.id && (
            <BigButton label="Cancel booking" variant="secondary" onPress={() => setAskingId(booking.id)} />
          )}

          {askingId === booking.id && (
            <View style={styles.ask}>
              <Text style={styles.askText}>Cancel this booking?</Text>
              <BigButton
                label="Yes, cancel"
                variant="danger"
                onPress={() => {
                  cancelBooking(booking.id);
                  setAskingId(null);
                }}
              />
              <BigButton label="No, keep it" variant="secondary" onPress={() => setAskingId(null)} />
            </View>
          )}
        </View>
      ))}

      <BigButton label="Book another table" onPress={() => router.navigate('/home/book')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  empty: { fontSize: font.body, color: colors.muted, textAlign: 'center', marginVertical: spacing.l },
  item: { marginBottom: spacing.l },
  ask: {
    backgroundColor: colors.dangerLight,
    borderColor: colors.danger,
    borderWidth: 2,
    borderRadius: 14,
    padding: spacing.m,
    marginTop: spacing.s,
  },
  askText: { fontSize: font.large, fontWeight: 'bold', color: colors.text, marginBottom: spacing.s },
});
