
import { Pressable, StyleSheet, Text } from 'react-native';
import { theme } from './routineTheme';

type Props = { label: string; onPress: () => void };

export default function RoutineModalButton({ label, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    minHeight: 48,
    minWidth: 48,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: '#FFFFFF',
    fontSize: Math.max(theme.text.body, 12),
    fontWeight: '600',
    textAlign: 'center',
    flexShrink: 1,
  },
  pressed: { opacity: 0.8 },
});
