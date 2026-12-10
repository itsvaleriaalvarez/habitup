
import { Pressable, StyleSheet, Text, View } from 'react-native';
import RoutineCard, { RoutineItem } from './RoutineCard';
import { theme } from './routineTheme';

type Props = {
  title: string;
  items: RoutineItem[];
  selectedId: string | null;
  onItemPress: (id: string) => void;
  onViewAll: () => void;
};

export default function RoutineSection({
  title,
  items,
  selectedId,
  onItemPress,
  onViewAll,
}: Props) {
  return (
    <View style={styles.section}>
      <View style={styles.heading}>
        <Text style={styles.title}>{title}</Text>

        <Pressable
          onPress={onViewAll}
          accessibilityRole="button"
          accessibilityLabel={`Ver todas las rutinas de ${title}`}
          hitSlop={theme.spacing.sm}
          style={styles.viewAllButton}
        >
          <Text style={styles.viewAll}>Ver todo</Text>
        </Pressable>
      </View>

      <View style={styles.cards}>
        {items.map((item) => (
          <RoutineCard
            key={item.id}
            item={item}
            selected={selectedId === item.id}
            onPress={() => onItemPress(item.id)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 12,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
    flexWrap: 'wrap',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.primary,
    flexShrink: 1,
  },
  viewAllButton: {
    minWidth: 48,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  viewAll: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  cards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    flexWrap: 'wrap',
    gap: 8,
  },
});
