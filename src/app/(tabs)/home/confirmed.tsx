import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { BookingCard } from '@/components/booking-card';
import { Screen } from '@/components/screen';
import { colors, font, spacing } from '@/constants/theme';
import { useBookings } from '@/state/bookings';

// Booking confirmed: tick, confirmation number and a summary.
export default function ConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { bookings } = useBookings();
  const booking = bookings.find((b) => b.id === id);

  function backToHome() {
    router.dismissAll();
  }

  if (!booking) {
    return (
      <Screen>
        <Text style={styles.text}>We could not find this booking.</Text>
        <BigButton label="Back to home" onPress={backToHome} />
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.tick}>
        <Text style={styles.tickText}>✓</Text>
      </View>
      <Text style={styles.title}>Your table is booked!</Text>
      <Text style={styles.number}>Confirmation No. {booking.confirmationNo}</Text>
      <Text style={styles.text}>Show this number when you arrive.</Text>

      <BookingCard booking={booking} />

      <View style={{ height: spacing.m }} />
      <BigButton
        label="My bookings"
        onPress={() => {
          router.dismissAll();
          router.navigate('/bookings');
        }}
      />
      <BigButton label="Back to home" variant="secondary" onPress={backToHome} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  tick: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.success,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.m,
  },
  tickText: { fontSize: 56, color: colors.primaryText, fontWeight: 'bold' },
  title: { fontSize: font.title, fontWeight: 'bold', color: colors.text, textAlign: 'center', marginTop: spacing.m },
  number: { fontSize: font.large, fontWeight: 'bold', color: colors.primary, textAlign: 'center', marginTop: spacing.s },
  text: { fontSize: font.body, color: colors.muted, textAlign: 'center', marginBottom: spacing.m },
});
