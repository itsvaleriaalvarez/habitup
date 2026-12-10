import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { emptyProgress, ProgressData } from '../../storage/progress';

const BLUE = '#0047D5';

export default function WeeklyStats({
  progress = emptyProgress,
}: {
  progress?: ProgressData;
}) {
  const weeklyStats = [
    {
      icon: 'checkmark-circle-outline' as const,
      number: progress.completedHabits,
      label: 'Completados',
    },
    {
      icon: 'list-outline' as const,
      number: progress.totalHabits,
      label: 'Registrados',
    },
    {
      icon: 'calendar-outline' as const,
      number: progress.activeDays,
      label: 'Días activos',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.title}>Últimos 7 días</Text>

        <Link
          href="/health-report"
          accessibilityRole="link"
          accessibilityLabel="Ver todo el informe de salud"
          style={styles.linkButton}
        >
          <Text style={styles.link}>Ver todo</Text>
        </Link>
      </View>

      <View style={styles.cards}>
        {weeklyStats.map((stat) => (
          <LinearGradient
            key={stat.label}
            colors={['#8EAAEE', '#FFFFFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.card}
          >
            <Ionicons
              name={stat.icon}
              size={23}
              color={BLUE}
              accessible={false}
            />
            <Text style={styles.number}>{stat.number}</Text>
            <Text style={styles.label}>{stat.label}</Text>
          </LinearGradient>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 25,
  },
  heading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
    minHeight: 48,
    flexWrap: 'wrap',
  },
  title: {
    fontSize: 19,
    fontWeight: '900',
    color: BLUE,
    flexShrink: 1,
  },
  linkButton: {
    minWidth: 48,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  link: {
    color: BLUE,
    fontSize: 12,
    fontWeight: '700',
  },
  cards: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  card: {
    flex: 1,
    minWidth: 90,
    minHeight: 112,
    borderRadius: 17,
    paddingVertical: 13,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    color: BLUE,
    fontSize: 25,
    fontWeight: '900',
    marginTop: 5,
    textAlign: 'center',
  },
  label: {
    color: BLUE,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 3,
    flexShrink: 1,
  },
});
