
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import {
    completeOnboarding,
    defaultHabits,
} from '../storage/habits';

const BLUE = '#0047D5';
const ORANGE = '#F18701';

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const toggleHabit = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const finish = async () => {
    if (saving) return;

    setSaving(true);

    try {
      const habits = defaultHabits
        .filter((habit) => selected.includes(habit.id))
        .map((habit) => ({ ...habit, completed: false }));

      await completeOnboarding(habits);
      router.replace('/');
    } catch (error) {
      console.error('Error al completar el onboarding', error);
      setSaving(false);
    }
  };

  const skip = () => {
    setSelected([]);
    void finishWithNoHabits();
  };

  const finishWithNoHabits = async () => {
    if (saving) return;

    setSaving(true);

    try {
      await completeOnboarding([]);
      router.replace('/');
    } catch (error) {
      console.error('Error al saltar el onboarding', error);
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.top}>
          <Text style={styles.logo}>HabitUp</Text>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Saltar introducción"
            onPress={skip}
            disabled={saving}
            style={styles.skipButton}
          >
            <Text style={styles.skipText}>Saltar</Text>
          </Pressable>
        </View>

        <View style={styles.progress}>
          <View style={[styles.progressPart, styles.active]} />
          <View
            style={[
              styles.progressPart,
              step === 2 && styles.active,
            ]}
          />
        </View>

        {step === 1 ? (
          <View style={styles.welcome}>
            <Text style={styles.emoji}>🌱</Text>

            <Text style={styles.title}>
              ¡Bienvenida a HabitUp!
            </Text>

            <Text style={styles.description}>
              Empieza a construir hábitos saludables y alcanza
              tus objetivos poco a poco.
            </Text>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Continuar a elegir hábitos"
              onPress={() => setStep(2)}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryText}>Comenzar</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.selection}>
            <Text style={styles.title}>
              Elige tus primeros hábitos
            </Text>

            <Text style={styles.description}>
              Selecciona los hábitos que quieres empezar a
              trabajar. Puedes elegir varios.
            </Text>

            {defaultHabits.map((habit) => {
              const isSelected = selected.includes(habit.id);

              return (
                <Pressable
                  key={habit.id}
                  accessibilityRole="checkbox"
                  accessibilityLabel={habit.title}
                  accessibilityState={{ checked: isSelected }}
                  onPress={() => toggleHabit(habit.id)}
                  style={[
                    styles.habit,
                    isSelected && styles.habitSelected,
                  ]}
                >
                  <View style={styles.habitInfo}>
                    <Text style={styles.habitTitle}>
                      {habit.title}
                    </Text>
                    <Text style={styles.habitSubtitle}>
                      {habit.subtitle}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.checkbox,
                      isSelected && styles.checkboxSelected,
                    ]}
                  >
                    {isSelected && (
                      <Text style={styles.checkmark}>✓</Text>
                    )}
                  </View>
                </Pressable>
              );
            })}

            <Text style={styles.counter}>
              {selected.length} hábitos seleccionados
            </Text>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Guardar hábitos seleccionados"
              disabled={selected.length === 0 || saving}
              onPress={finish}
              style={[
                styles.primaryButton,
                (selected.length === 0 || saving) &&
                  styles.disabledButton,
              ]}
            >
              <Text style={styles.primaryText}>
                {saving ? 'Guardando...' : 'Continuar'}
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    fontSize: 27,
    fontWeight: '900',
    color: BLUE,
  },
  skipButton: {
    minWidth: 60,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipText: {
    color: '#667085',
    fontSize: 14,
    fontWeight: '700',
  },
  progress: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 35,
  },
  progressPart: {
    flex: 1,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#E5EAF4',
  },
  active: {
    backgroundColor: BLUE,
  },
  welcome: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  emoji: {
    fontSize: 65,
    marginBottom: 25,
  },
  title: {
    fontSize: 27,
    fontWeight: '900',
    color: BLUE,
    textAlign: 'center',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    lineHeight: 25,
    color: '#667085',
    textAlign: 'center',
    marginBottom: 30,
  },
  selection: {
    flex: 1,
  },
  habit: {
    minHeight: 76,
    borderWidth: 1,
    borderColor: '#E5EAF4',
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  habitSelected: {
    borderColor: BLUE,
    backgroundColor: '#F0F5FF',
  },
  habitInfo: {
    flex: 1,
  },
  habitTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#25324A',
  },
  habitSubtitle: {
    fontSize: 13,
    color: '#667085',
    marginTop: 5,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderWidth: 2,
    borderColor: '#AAB4C5',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: BLUE,
    borderColor: BLUE,
  },
  checkmark: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
  counter: {
    textAlign: 'center',
    color: '#667085',
    marginVertical: 15,
    fontSize: 13,
  },
  primaryButton: {
    backgroundColor: BLUE,
    minHeight: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    paddingHorizontal: 20,
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  disabledButton: {
    backgroundColor: '#AAB4C5',
  },
});
