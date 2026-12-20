import { Stack } from 'expo-router';

import { stackOptions } from '@/constants/stack-options';

export default function HomeStack() {
  return (
    <Stack screenOptions={stackOptions}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="book" options={{ title: 'Book a table' }} />
    </Stack>
  );
}
