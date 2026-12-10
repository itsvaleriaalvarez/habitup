import AsyncStorage from '@react-native-async-storage/async-storage';

export type Habit = {
  id: string;
  title: string;
  subtitle: string;
  completed: boolean;
};

const STORAGE_KEY = '@habitup:habits';
const HISTORY_KEY = '@habitup:habits:history';

export const ONBOARDING_KEY = '@habitup:onboarding-completed';

export const defaultHabits: Habit[] = [
  {
    id: '1',
    title: 'Tomar agua',
    subtitle: '6 de 8 vasos',
    completed: false,
  },
  {
    id: '2',
    title: 'Entrenamiento',
    subtitle: '40 minutos',
    completed: false,
  },
  {
    id: '3',
    title: 'Sueño',
    subtitle: '8 horas',
    completed: false,
  },
  {
    id: '4',
    title: 'Dieta',
    subtitle: 'Saludable',
    completed: false,
  },
];

export function getLocalDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  return year + '-' + month + '-' + day;
}

export async function loadHabitHistory(): Promise<
  Record<string, Habit[]>
> {
  const saved = await AsyncStorage.getItem(HISTORY_KEY);
  return saved ? JSON.parse(saved) : {};
}

export async function loadHabits(): Promise<Habit[]> {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);

    const habits: Habit[] = saved !== null
      ? JSON.parse(saved)
      : [];

    const history = await loadHabitHistory();
    const today = history[getLocalDate()] || [];

    return habits.map(habit => ({
      ...habit,
      completed: today.some(
        item => item.id === habit.id && item.completed
      ),
    }));
  } catch (error) {
    console.error('Error al cargar los hábitos', error);
    return [];
  }
}

export async function saveHabits(
  habits: Habit[]
): Promise<void> {
  try {
    const history = await loadHabitHistory();

    history[getLocalDate()] = habits;

    await AsyncStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(history)
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(habits)
    );
  } catch (error) {
    console.error('Error al guardar los hábitos', error);
  }
}

export async function completeOnboarding(
  habits: Habit[]
): Promise<void> {
  await saveHabits(habits);
  await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
}