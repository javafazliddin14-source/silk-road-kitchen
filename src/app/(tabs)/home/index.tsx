import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BigButton } from '@/components/big-button';
import { Screen } from '@/components/screen';
import { colors, font, spacing } from '@/constants/theme';

// Home screen, as in docs/wireframes/: name, picture, opening hours, two big buttons.
export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: colors.background }}>
      <Screen>
        <Text style={styles.name}>Silk Road Kitchen</Text>

        {/* Picture placeholder until the restaurant gives us a photo */}
        <View style={styles.picture} accessibilityLabel="Picture of plov">
          <Text style={styles.pictureEmoji}>🍛</Text>
          <Text style={styles.pictureText}>Plov · Lagman · Shashlik</Text>
        </View>

        <Text style={styles.hours}>Open daily 11:00–23:00</Text>
        <Text style={styles.welcome}>
          Book your table and order your plov in advance — it will be hot and ready when you arrive.
        </Text>

        <BigButton label="Book a table" onPress={() => router.push('/home/book')} />
        <BigButton label="View menu" variant="secondary" onPress={() => router.navigate('/menu')} />
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: font.title,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
    marginVertical: spacing.m,
  },
  picture: {
    height: 200,
    borderRadius: 20,
    backgroundColor: colors.accentLight,
    borderWidth: 3,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pictureEmoji: { fontSize: 96 },
  pictureText: { fontSize: font.body, color: colors.primary, fontWeight: 'bold' },
  hours: {
    fontSize: font.large,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginTop: spacing.m,
  },
  welcome: {
    fontSize: font.body,
    color: colors.muted,
    textAlign: 'center',
    marginVertical: spacing.m,
    lineHeight: 26,
  },
});
