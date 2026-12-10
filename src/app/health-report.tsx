import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNavigation from '../components/BottomNavigation';
import { GoalGrid } from '../components/GoalGrid';
import { HeartRateCard } from '../components/HeartRateCard';
import { MetricCards } from '../components/MetricCards';
import { emptyProgress, loadPeriodProgress, loadProgress } from '../storage/progress';

export default function HealthReportScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ period?: string }>();

  const period = params.period || 'Resumen';

  const subtitle =
    period === 'Semana'
      ? 'Así ha sido tu actividad durante esta semana.'
      : period === 'Mes'
        ? 'Así ha sido tu actividad durante este mes.'
        : 'Conoce cómo estás avanzando y cuida tu bienestar.';

  const sectionTitle =
    period === 'Semana'
      ? 'Estadísticas semanales'
      : period === 'Mes'
        ? 'Estadísticas mensuales'
        : 'Resumen de actividad';

  const [progress, setProgress] = useState(emptyProgress);
const [score, setScore] = useState('0%');

useFocusEffect(
  useCallback(() => {
    let active = true;

    Promise.all([
      loadProgress(),
      loadPeriodProgress(period === 'Mes' ? 'Mes' : 'Semana'),
    ]).then(([general, selected]) => {
      if (active) {
        setProgress(general);
        setScore(selected.percentage + '%');
      }
    });

    return () => {
      active = false;
    };
  }, [period])
);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Volver a la pantalla anterior"
            hitSlop={4}
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={23}
              color="#0047D5"
              accessible={false}
            />
          </Pressable>

          <Text style={styles.title}>Informe de salud</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>

        <View style={styles.scoreCard}>
          <View style={styles.scoreInfo}>
            <Text style={styles.scoreLabel}>Cumplimiento de hábitos</Text>
            <Text style={styles.score}>{score}</Text>
            <Text style={styles.scoreDescription}>
              ¡Vas por buen camino!
            </Text>
          </View>
          <Ionicons
            name="heart-circle"
            size={64}
            color="#FFFFFF"
            accessible={false}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{sectionTitle}</Text>
          <Text style={styles.sectionSubtitle}>Tus métricas</Text>
        </View>

        <MetricCards />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Salud cardiovascular</Text>
          <Text style={styles.sectionSubtitle}>Frecuencia cardíaca</Text>
        </View>

        <HeartRateCard />

        <View style={styles.goalCard}>
        <GoalGrid days={progress.days} />
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ver evolución de hábitos"
          accessibilityHint="Abre el progreso y la evolución de tus hábitos"
          style={styles.detailButton}
          onPress={() =>
            router.push({
              pathname: '/habit-evolution',
              params: {
                period: period === 'Mes' ? 'Mes' : 'Semana',
              },
            })
          }
        >
          <View style={styles.detailInfo}>
            <Text style={styles.detailButtonText}>
              Ver evolución de hábitos
            </Text>
            <Text style={styles.detailSubtitle}>
              Consulta tu progreso y tus hábitos
            </Text>
          </View>
          <Ionicons
            name="arrow-forward-circle"
            size={28}
            color="#FFFFFF"
            accessible={false}
          />
        </Pressable>
      </ScrollView>

      <BottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 30,
  },
  header: {
    marginBottom: 20,
  },
  backButton: {
    minWidth: 48,
    minHeight: 48,
    marginBottom: 12,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  title: {
    color: '#0047D5',
    fontSize: 26,
    fontWeight: '800',
    flexShrink: 1,
  },
  subtitle: {
    color: '#7A7468',
    fontSize: 13,
    marginTop: 6,
    flexShrink: 1,
  },
  scoreCard: {
    backgroundColor: '#0047D5',
    borderRadius: 22,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 26,
  },
  scoreInfo: {
    flex: 1,
    minWidth: 120,
  },
  scoreLabel: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    flexShrink: 1,
  },
  score: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
    marginTop: 3,
  },
  scoreDescription: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 3,
    flexShrink: 1,
  },
  sectionHeader: {
    marginBottom: 14,
  },
  sectionTitle: {
    color: '#0047D5',
    fontSize: 17,
    fontWeight: '700',
    flexShrink: 1,
  },
  sectionSubtitle: {
    color: '#7A7468',
    fontSize: 12,
    marginTop: 4,
    flexShrink: 1,
  },
  goalCard: {
    marginTop: 10,
    padding: 14,
    backgroundColor: '#F5F7FF',
    borderRadius: 20,
  },
  detailButton: {
    minHeight: 48,
    backgroundColor: '#F18701',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 12,
    marginBottom: 20,
  },
  detailInfo: {
    flex: 1,
  },
  detailButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    flexShrink: 1,
  },
  detailSubtitle: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 4,
    flexShrink: 1,
  },
});
