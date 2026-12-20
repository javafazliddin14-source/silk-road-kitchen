import { Stack } from 'expo-router';

import { stackOptions } from '@/constants/stack-options';

export default function HomeStack() {
  return (
    <Stack screenOptions={stackOptions}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="book" options={{ title: 'Book a table' }} />
      <Stack.Screen name="pre-order" options={{ title: 'Pre-order' }} />
      <Stack.Screen
        name="confirmed"
        options={{ title: 'Booking confirmed', headerBackVisible: false, headerLeft: () => null, gestureEnabled: false }}
      />
    </Stack>
  );
}
