import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { DishPhoto } from '@/components/dish-photo';
import { Screen } from '@/components/screen';
import { colors, font, spacing } from '@/constants/theme';
import { findMenuItem } from '@/data/menu';
import { formatUzs } from '@/models/money';

// Dish details: big photo, name, description, price and cooking time.
export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = findMenuItem(id);

  if (!item) {
    return (
      <Screen>
        <Stack.Screen options={{ title: 'Dish details' }} />
        <Text style={styles.description}>Sorry, we could not find this dish.</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: item.name }} />
      <DishPhoto photo={item.photo} size={220} wide />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.description}>{item.description}</Text>

      <View style={styles.facts}>
        <Text style={styles.fact}>Price: <Text style={styles.bold}>{formatUzs(item.price)}</Text></Text>
        <Text style={styles.fact}>Cooking time: <Text style={styles.bold}>{item.prepTime} min</Text></Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  name: { fontSize: font.title, fontWeight: 'bold', color: colors.text, marginTop: spacing.m },
  description: { fontSize: font.body, color: colors.muted, lineHeight: 26, marginTop: spacing.s },
  facts: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.m,
    marginVertical: spacing.m,
    gap: spacing.s,
  },
  fact: { fontSize: font.body, color: colors.text },
  bold: { fontWeight: 'bold', color: colors.primary },
});
