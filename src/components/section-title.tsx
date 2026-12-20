import { StyleSheet, Text } from 'react-native';

import { colors, font, spacing } from '@/constants/theme';

export function SectionTitle({ children }: { children: string }) {
  return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: { fontSize: font.body + 2, fontWeight: 'bold', color: colors.text, marginTop: spacing.m, marginBottom: spacing.s },
});
