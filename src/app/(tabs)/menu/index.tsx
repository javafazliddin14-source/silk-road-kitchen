import { useRouter } from 'expo-router';
import { useRef } from 'react';
import { Pressable, ScrollView, ScrollViewInstance, StyleSheet, Text, View } from 'react-native';

import { DishRow } from '@/components/dish-row';
import { colors, font, spacing } from '@/constants/theme';
import { CATEGORIES, itemsInCategory } from '@/data/menu';

// Menu: dishes grouped by category, with category buttons at the top
// (they wrap onto two lines, so every category is visible without scrolling).
export default function MenuScreen() {
  const router = useRouter();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const sectionY = useRef<Record<string, number>>({});

  function jumpTo(category: string) {
    const y = sectionY.current[category] ?? 0;
    scrollRef.current?.scrollTo({ y, animated: true });
  }

  return (
    <View style={styles.screen}>
      <View style={styles.chips}>
        {CATEGORIES.map((category) => (
          <Pressable key={category} accessibilityRole="button" onPress={() => jumpTo(category)} style={styles.chip}>
            <Text style={styles.chipText}>{category}</Text>
          </Pressable>
        ))}
      </View>

      <ScrollView ref={scrollRef} contentContainerStyle={styles.list}>
        {CATEGORIES.map((category) => (
          <View
            key={category}
            onLayout={(event) => {
              sectionY.current[category] = event.nativeEvent.layout.y;
            }}>
            <Text style={styles.section}>{category}</Text>
            {itemsInCategory(category).map((item) => (
              <DishRow key={item.id} item={item} onPress={() => router.push(`/menu/${item.id}`)} />
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.s,
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.s,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  chip: {
    minHeight: 48,
    paddingHorizontal: spacing.m,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.card,
    justifyContent: 'center',
  },
  chipText: { fontSize: font.small, fontWeight: 'bold', color: colors.primary },
  list: { padding: spacing.m, paddingBottom: spacing.l * 2, maxWidth: 600, width: '100%', alignSelf: 'center' },
  section: {
    fontSize: font.large,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: spacing.m,
    marginBottom: spacing.s,
  },
});
