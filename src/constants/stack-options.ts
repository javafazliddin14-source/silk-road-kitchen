import { colors, font } from './theme';

// Header style for the stack inside each tab.
export const stackOptions = {
  headerStyle: { backgroundColor: colors.background },
  headerTintColor: colors.primary,
  headerTitleStyle: { fontSize: font.large, fontWeight: 'bold' as const, color: colors.text },
  headerShadowVisible: false,
  contentStyle: { backgroundColor: colors.background },
};
