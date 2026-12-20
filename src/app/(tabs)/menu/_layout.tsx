import { Stack } from 'expo-router';

import { stackOptions } from '@/constants/stack-options';

export default function MenuStack() {
  return (
    <Stack screenOptions={stackOptions}>
      <Stack.Screen name="index" options={{ title: 'Menu' }} />
      <Stack.Screen name="[id]" options={{ title: 'Dish details' }} />
    </Stack>
  );
}
