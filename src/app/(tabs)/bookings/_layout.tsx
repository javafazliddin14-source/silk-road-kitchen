import { Stack } from 'expo-router';

import { stackOptions } from '@/constants/stack-options';

export default function BookingsStack() {
  return (
    <Stack screenOptions={stackOptions}>
      <Stack.Screen name="index" options={{ title: 'My bookings' }} />
    </Stack>
  );
}
