import { StyleSheet, Text, TextInput, View } from 'react-native';

import { colors, font, spacing } from '@/constants/theme';

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  keyboardType?: 'default' | 'phone-pad';
};

// A label and a big text input.
export function TextField({ label, value, onChangeText, placeholder, keyboardType = 'default' }: Props) {
  return (
    <View style={styles.box}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        keyboardType={keyboardType}
        accessibilityLabel={label}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { marginBottom: spacing.m },
  label: { fontSize: font.body, fontWeight: 'bold', color: colors.text, marginBottom: spacing.xs },
  input: {
    minHeight: 52,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.card,
    paddingHorizontal: spacing.m,
    fontSize: font.body,
    color: colors.text,
  },
});
