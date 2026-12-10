import { Habit, getLocalDate, loadHabitHistory } from './habits';

export type DailyProgress = {
  date: string;
  total: number;
  completed: number;
  percentage: number;
};

export type ProgressData = {
  percentage: number;
  completedHabits: number;
  totalHabits: number;
  activeDays: number;
  days: DailyProgress[];
};

export const emptyProgress: ProgressData = {
  percentage: 0,
  completedHabits: 0,
  totalHabits: 0,
  activeDays: 0,
  days: [],
};

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return year + '-' + month + '-' + day;
}

export async function loadProgress(
  currentHabits?: Habit[]
): Promise<ProgressData> {
  const history = await loadHabitHistory();

  if (currentHabits !== undefined) {
    history[getLocalDate()] = currentHabits;
  }

  const today = new Date();
  const days: DailyProgress[] = [];

  for (let i = 20; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    const key = formatDate(date);
    const habits = history[key] || [];

    const total = habits.length;
    const completed = habits.filter(
      habit => habit.completed
    ).length;

    days.push({
      date: key,
      total,
      completed,
      percentage: total > 0
        ? Math.round((completed / total) * 100)
        : 0,
    });
  }

  const week = days.slice(-7);

  const totalHabits = week.reduce(
    (sum, day) => sum + day.total, 0
  );

  const completedHabits = week.reduce(
    (sum, day) => sum + day.completed, 0
  );

  const activeDays = week.filter(
    day => day.completed > 0
  ).length;

  return {
    percentage: totalHabits > 0
      ? Math.round((completedHabits / totalHabits) * 100)
      : 0,
    completedHabits,
    totalHabits,
    activeDays,
    days,
  };
}
export async function loadPeriodProgress(period: 'Semana' | 'Mes') {
  const history = await loadHabitHistory();
  const limit = period === 'Mes' ? 30 : 7;

  const habitMap = new Map<string, {
    id: string;
    name: string;
    total: number;
    completed: number;
  }>();

  let total = 0;
  let completed = 0;
  let activeDays = 0;

  for (let i = limit - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const habits = history[formatDate(date)] || [];

    if (habits.some(habit => habit.completed)) {
      activeDays++;
    }

    habits.forEach(habit => {
      total++;

      if (habit.completed) {
        completed++;
      }

      const item = habitMap.get(habit.id) || {
        id: habit.id,
        name: habit.title,
        total: 0,
        completed: 0,
      };

      item.name = habit.title;
      item.total++;

      if (habit.completed) {
        item.completed++;
      }

      habitMap.set(habit.id, item);
    });
  }

  return {
    percentage: total > 0
      ? Math.round(completed / total * 100)
      : 0,
    activeDays,
    limit,
    habits: Array.from(habitMap.values()).map(habit => ({
      id: habit.id,
      name: habit.name,
      progress: habit.completed / habit.total,
      completed: habit.completed + ' de ' + habit.total + ' días',
      icon: 'checkmark-circle-outline' as const,
    })),
  };
}