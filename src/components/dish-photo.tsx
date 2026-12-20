import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';

// Photo placeholder: a big emoji on a saffron tile.
// `wide` makes the tile as wide as the screen (Dish details).
export function DishPhoto({ photo, size, wide = false }: { photo: string; size: number; wide?: boolean }) {
  return (
    <View style={[styles.tile, { height: size, width: wide ? '100%' : size }]}>
      <Text style={{ fontSize: size * 0.55 }}>{photo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    backgroundColor: colors.accentLight,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
