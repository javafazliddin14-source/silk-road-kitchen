import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { DishPhoto } from '@/components/dish-photo';
import { Screen } from '@/components/screen';
import { Stepper } from '@/components/stepper';
import { colors, font, spacing } from '@/constants/theme';
import { findMenuItem } from '@/data/menu';
import { formatUzs } from '@/models/money';
import { useBookingDraft } from '@/state/booking-draft';

// Dish details: big photo, name, description, price, cooking time,
// quantity and "Add to pre-order".
export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { slot, addItem } = useBookingDraft();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const item = findMenuItem(id);

  if (!item) {
    return (
      <Screen>
        <Stack.Screen options={{ title: 'Dish details' }} />
        <Text style={styles.description}>Sorry, we could not find this dish.</Text>
      </Screen>
    );
  }

  function addToPreOrder() {
    if (!item) return;
    addItem(item.id, quantity);
    if (slot) {
      // A table is chosen: go back to the pre-order (user flow).
      router.back();
      router.navigate('/home/pre-order');
    } else {
      setAdded(true);
    }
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

      <View style={styles.quantity}>
        <Text style={styles.quantityLabel}>Quantity</Text>
        <Stepper value={quantity} min={1} max={20} onChange={(n) => { setQuantity(n); setAdded(false); }} />
      </View>

      <BigButton label={`Add to pre-order · ${formatUzs(item.price * quantity)}`} onPress={addToPreOrder} />

      {added && (
        <View style={styles.added}>
          <Text style={styles.addedText}>✓ Added to your pre-order. Book a table to send it to the kitchen.</Text>
          <BigButton label="Book a table" variant="secondary" onPress={() => router.navigate('/home/book')} />
        </View>
      )}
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
  quantity: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.m },
  quantityLabel: { fontSize: font.body + 2, fontWeight: 'bold', color: colors.text },
  added: {
    backgroundColor: colors.successLight,
    borderColor: colors.success,
    borderWidth: 2,
    borderRadius: 14,
    padding: spacing.m,
    marginTop: spacing.m,
  },
  addedText: { fontSize: font.body, color: colors.text, marginBottom: spacing.s },
});
