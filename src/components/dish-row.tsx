import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DishPhoto } from '@/components/dish-photo';
import { colors, font, spacing } from '@/constants/theme';
import { formatUzs } from '@/models/money';
import { MenuItem } from '@/models/types';

// One dish in the Menu list: photo, name, price and cooking time.
export function DishRow({ item, onPress }: { item: MenuItem; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]}>
      <DishPhoto photo={item.photo} size={72} />
      <View style={styles.text}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{formatUzs(item.price)}</Text>
        <Text style={styles.time}>⏱ {item.prepTime} min</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: spacing.s,
    marginBottom: spacing.s,
    borderWidth: 1,
    borderColor: colors.border,
  },
  text: { flex: 1, marginLeft: spacing.m },
  name: { fontSize: font.body, fontWeight: 'bold', color: colors.text },
  price: { fontSize: font.body, color: colors.primary, fontWeight: 'bold', marginTop: 2 },
  time: { fontSize: font.small, color: colors.muted, marginTop: 2 },
  arrow: { fontSize: 32, color: colors.muted, paddingHorizontal: spacing.s },
});
