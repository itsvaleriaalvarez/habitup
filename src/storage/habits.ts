
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Habit = {
  id: string;
  title: string;
  subtitle: string;
  completed: boolean;
};

const STORAGE_KEY = '@habitup:habits';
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

export async function loadHabits(): Promise<Habit[]> {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    return saved !== null ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Error al cargar los hábitos', error);
    return [];
  }
}

export async function saveHabits(habits: Habit[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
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
