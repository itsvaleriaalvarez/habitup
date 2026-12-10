
import { useRouter } from 'expo-router';
import Head from 'expo-router/head';
import { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomNavigation from '../components/BottomNavigation';
import HabitModal from '../components/home/HabitModal';
import HomeHeader from '../components/home/HomeHeader';
import ProgressCard from '../components/home/ProgressCard';
import TodayHabits from '../components/home/TodayHabits';
import TodayRoutine from '../components/home/TodayRoutine';
import WeeklyStats from '../components/home/WeeklyStats';

import {
  Habit,
  getLocalDate,
  loadHabits,
  saveHabits
} from '../storage/habits';

import { emptyProgress, loadProgress } from '../storage/progress';
const BLUE = '#0047D5';
const RED = '#D93025';

export default function HomeScreen() {
  const router = useRouter();

  const [habits, setHabits] = useState<Habit[]>([]);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
  const [habitToDelete, setHabitToDelete] = useState<Habit | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [storageLoaded, setStorageLoaded] = useState(false);
  const [progress, setProgress] = useState(emptyProgress);

 const [loadedDate, setLoadedDate] = useState('');

useEffect(() => {
  let active = true;
  let currentDate = '';

  const refreshHabits = async () => {
    const today = getLocalDate();

    if (today === currentDate) return;

    currentDate = today;
    setStorageLoaded(false);

    const savedHabits = await loadHabits();

    if (active && currentDate === today) {
      setHabits(savedHabits);
      setLoadedDate(today);
      setStorageLoaded(true);
    }
  };

  refreshHabits();

  const interval = setInterval(refreshHabits, 1000);

  return () => {
    active = false;
    clearInterval(interval);
  };
}, []);

useEffect(() => {
  if (storageLoaded && loadedDate === getLocalDate()) {
    saveHabits(habits);
  }
}, [habits, storageLoaded, loadedDate]);
useEffect(() => {
  if (!storageLoaded || loadedDate !== getLocalDate()) return;

  let active = true;

  loadProgress(habits).then((data) => {
    if (active) {
      setProgress(data);
    }
  });

  return () => {
    active = false;
  };
}, [habits, storageLoaded, loadedDate]);
  const openAddModal = () => {
    setSelectedHabit(null);
    setModalVisible(true);
  };

  const openEditModal = (habit: Habit) => {
    setSelectedHabit(habit);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedHabit(null);
  };

  const handleSaveHabit = (title: string, subtitle: string) => {
    if (selectedHabit) {
      setHabits((current) =>
        current.map((habit) =>
          habit.id === selectedHabit.id
            ? { ...habit, title, subtitle }
            : habit
        )
      );
    } else {
      const newHabit: Habit = {
        id: Date.now().toString(),
        title,
        subtitle,
        completed: false,
      };

      setHabits((current) => [newHabit, ...current]);
    }

    closeModal();
  };

  const handleToggleHabit = (id: string) => {
    setHabits((current) =>
      current.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    );
  };

  const handleDeleteHabit = (habit: Habit) => {
    setHabitToDelete(habit);
  };

  const confirmDeleteHabit = () => {
    if (!habitToDelete) return;

    const habitId = habitToDelete.id;

    setHabits((current) =>
      current.filter((habit) => habit.id !== habitId)
    );

    setHabitToDelete(null);
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Head>
        <title>HabitUp - Seguimiento de Hábitos y Rutinas</title>
        <meta
          name="description"
          content="HabitUp es tu aplicación para crear, seguir y cumplir tus hábitos y rutinas diarias de entrenamiento y bienestar."
        />
      </Head>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader />
      <ProgressCard percentage={progress.percentage} />
       <WeeklyStats progress={progress} />

        <View style={styles.section}>
          <View style={styles.heading}>
            <Text accessibilityRole="header" style={styles.title}>
              Tu Rutina de Hoy
            </Text>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Ver rutina completa"
              style={styles.actionButton}
              onPress={() => router.push('/routines' as never)}
            >
              <Text style={styles.action}>Ver rutina</Text>
            </Pressable>
          </View>

          <TodayRoutine />
        </View>

        <View style={styles.section}>
          <View style={styles.heading}>
            <Text accessibilityRole="header" style={styles.title}>
              Hábitos de hoy
            </Text>
          </View>

          <TodayHabits
            habits={habits}
            onEdit={openEditModal}
            onToggle={handleToggleHabit}
            onDelete={handleDeleteHabit}
          />
        </View>
      </ScrollView>

      <BottomNavigation onAdd={openAddModal} />

      <HabitModal
        visible={modalVisible}
        habit={selectedHabit}
        onClose={closeModal}
        onSave={handleSaveHabit}
      />

      <Modal
        visible={habitToDelete !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setHabitToDelete(null)}
      >
        <View style={styles.overlay}>
          <View
            style={styles.confirmModal}
            accessible
            accessibilityLabel="Confirmación para eliminar hábito"
          >
            <Text style={styles.confirmTitle}>
              ¿Deseas eliminar este hábito?
            </Text>

            <Text style={styles.confirmDescription}>
              ¿Estás segura de que quieres eliminar
              {' '}"{habitToDelete?.title}"?
            </Text>

            <View style={styles.confirmActions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Cancelar eliminación"
                style={styles.cancelButton}
                onPress={() => setHabitToDelete(null)}
              >
                <Text style={styles.cancelText}>No</Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Confirmar eliminación del hábito"
                style={styles.deleteButton}
                onPress={confirmDeleteHabit}
              >
                <Text style={styles.deleteText}>Sí, eliminar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
  },
  section: {
    marginBottom: 8,
  },
  heading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 13,
  },
  title: {
    fontSize: 19,
    fontWeight: '900',
    color: BLUE,
    flexShrink: 1,
  },
  actionButton: {
    minWidth: 48,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  action: {
    color: BLUE,
    fontSize: 12,
    fontWeight: '700',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  confirmModal: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
  },
  confirmTitle: {
    color: BLUE,
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
    flexShrink: 1,
  },
  confirmDescription: {
    color: '#667085',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 22,
    flexShrink: 1,
  },
  confirmActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    minWidth: 100,
    minHeight: 48,
    padding: 13,
    borderRadius: 12,
    backgroundColor: '#EEF2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    color: BLUE,
    fontSize: 14,
    fontWeight: '800',
  },
  deleteButton: {
    flex: 1,
    minWidth: 100,
    minHeight: 48,
    padding: 13,
    borderRadius: 12,
    backgroundColor: RED,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
