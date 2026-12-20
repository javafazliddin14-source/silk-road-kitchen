import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { BookingDraftProvider } from '@/state/booking-draft';
import { BookingsProvider } from '@/state/bookings';

export default function RootLayout() {
  return (
    <BookingsProvider>
      <BookingDraftProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
      </BookingDraftProvider>
    </BookingsProvider>
  );
}
