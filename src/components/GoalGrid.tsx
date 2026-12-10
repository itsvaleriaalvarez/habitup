import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { DailyProgress } from '../storage/progress';

export const GoalGrid: React.FC<{
  days?: DailyProgress[];
}> = ({ days = [] }) => {
  const progressDays = Array.from(
    { length: 21 },
    (_, index) => days[index]
  );

  const completedDays = days.filter(
    day => day.total > 0 && day.percentage === 100
  ).length;

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>
          Cumplimiento de Objetivos
        </Text>
      </View>

      <View
        style={styles.gridContainer}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel="Objetivos de los últimos 21 días"
        accessibilityValue={{
          min: 0,
          max: 21,
          now: completedDays,
        }}
      >
        {progressDays.map((day, idx) => (
          <View
            key={idx}
            accessible={false}
            style={[
              styles.circleDot,
              {
                backgroundColor:
                  !day || day.total === 0
                    ? '#E5E7EB'
                    : day.percentage === 100
                    ? '#91F052'
                    : day.completed > 0
                    ? '#E2EC48'
                    : '#F4A6A6',
              },
            ]}
          />
        ))}
      </View>

      <Text style={{ marginTop: 12, color: '#667085', fontSize: 12 }}>
        {completedDays} de 21 días con objetivos cumplidos
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    flexWrap: 'wrap',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2B42B6',
    flexShrink: 1,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'flex-start',
  },
  circleDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
});
