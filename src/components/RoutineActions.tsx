
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { theme } from './routineTheme';

type Props = {
  onCreate: () => void;
  onMyRoutines: () => void;
};

const gradient = require('../../assets/images/routines/action-gradient.png');

export default function RoutineActions({ onCreate, onMyRoutines }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Crear rutina"
        accessibilityHint="Abre el formulario para crear una nueva rutina"
        onPress={onCreate}
        style={({ pressed }) => [
          styles.action,
          pressed && styles.pressed,
        ]}
      >
        <ImageBackground
          source={gradient}
          resizeMode="stretch"
          imageStyle={styles.roundedImage}
          style={styles.image}
          accessible={false}
        >
          <Text style={styles.label}>Crear rutina</Text>
        </ImageBackground>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Mis rutinas"
        accessibilityHint="Muestra las rutinas que has creado"
        onPress={onMyRoutines}
        style={({ pressed }) => [
          styles.action,
          pressed && styles.pressed,
        ]}
      >
        <ImageBackground
          source={gradient}
          resizeMode="stretch"
          imageStyle={styles.roundedImage}
          style={styles.image}
          accessible={false}
        >
          <Text style={styles.label}>Mis rutinas</Text>
        </ImageBackground>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
  },
  action: {
    flex: 1,
    minWidth: 120,
    minHeight: 48,
    borderRadius: theme.radius.lg,
    overflow: 'hidden',
  },
  image: {
    minHeight: Math.max(theme.layout.actionHeight, 48),
    padding: theme.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundedImage: {
    borderRadius: theme.radius.lg,
  },
  label: {
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    flexShrink: 1,
  },
  pressed: {
    opacity: 0.85,
  },
});
