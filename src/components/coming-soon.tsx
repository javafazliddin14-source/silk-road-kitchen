import { StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/screen';
import { colors, font } from '@/constants/theme';

// Placeholder for a screen of a later roadmap phase.
export function ComingSoon({ what }: { what: string }) {
  return (
    <Screen>
      <Text style={styles.text}>{what} is coming soon.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: font.body, color: colors.muted, textAlign: 'center', marginTop: 40 },
});
