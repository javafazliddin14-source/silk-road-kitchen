import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, font } from '@/constants/theme';

type Props = {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

// −  4  +   (number of guests, quantity of a dish)
export function Stepper({ value, min, max, onChange }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Less"
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
        style={[styles.button, value <= min && styles.disabled]}>
        <Text style={styles.sign}>−</Text>
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="More"
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
        style={[styles.button, value >= max && styles.disabled]}>
        <Text style={styles.sign}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  button: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.3 },
  sign: { fontSize: 28, color: colors.primaryText, fontWeight: 'bold', lineHeight: 32 },
  value: { fontSize: font.large + 2, fontWeight: 'bold', color: colors.text, minWidth: 52, textAlign: 'center' },
});
