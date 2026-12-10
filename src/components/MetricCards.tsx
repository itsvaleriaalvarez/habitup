
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const MetricCards: React.FC = () => {
  const sleepBars = [12, 28, 16, 32, 20, 36, 18, 24];

  return (
    <View style={styles.grid}>
      <View
        style={[styles.card, { backgroundColor: '#8CAEEB' }]}
        accessible
        accessibilityLabel="Calorías activas: 670 calorías"
      >
        <Text style={styles.cardTitle}>Calorías activas</Text>
        <View style={styles.pillContainer}>
          <Text style={styles.pillText}>670 Cal</Text>
        </View>
      </View>

      <View
        style={[styles.card, { backgroundColor: '#E29DF5' }]}
        accessible
        accessibilityLabel="Pasos: 999 de 2000"
      >
        <View style={styles.iconRow}>
          <Ionicons name="footsteps" size={18} color="#FFFFFF" accessible={false} />
          <Text style={styles.cardTitle}>Pasos</Text>
        </View>
        <View style={styles.progressTrack} accessible={false}>
          <View style={[styles.progressFill, { width: '50%' }]} />
        </View>
        <Text style={styles.stepsValue}>999/2000</Text>
      </View>

      <View
        style={[styles.card, { backgroundColor: '#9E68ED' }]}
        accessible
        accessibilityLabel="Sueño. Gráfica de horas de descanso"
      >
        <View style={styles.iconRow}>
          <Ionicons name="moon" size={18} color="#FFFFFF" accessible={false} />
          <Text style={styles.cardTitle}>Sueño</Text>
        </View>
        <View style={styles.sleepBarsRow} accessible={false}>
          {sleepBars.map((h, i) => (
            <View key={i} style={[styles.sleepBar, { height: h }]} />
          ))}
        </View>
      </View>

      <View
        style={[styles.card, { backgroundColor: '#71C4F8' }]}
        accessible
        accessibilityLabel="Agua: 6 de 8 vasos"
      >
        <View style={styles.iconRow}>
          <Ionicons name="water" size={18} color="#FFFFFF" accessible={false} />
          <Text style={styles.cardTitle}>Agua</Text>
        </View>
        <View style={styles.waterBox}>
          <Text style={styles.waterText}>6/8 vasos</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 14,
  },
  card: {
    width: '47%',
    minHeight: 135,
    borderRadius: 22,
    padding: 16,
    justifyContent: 'space-between',
    flexGrow: 1,
    flexShrink: 1,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    flexShrink: 1,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  pillContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  pillText: {
    color: '#8CAEEB',
    fontWeight: '700',
    fontSize: 13,
  },
  progressTrack: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#522A82',
    borderRadius: 4,
  },
  stepsValue: {
    color: '#522A82',
    fontWeight: '700',
    fontSize: 12,
  },
  sleepBarsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 5,
    height: 42,
  },
  sleepBar: {
    width: 6,
    backgroundColor: '#43196E',
    borderRadius: 3,
  },
  waterBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
    borderRadius: 12,
    paddingVertical: 8,
    alignItems: 'center',
  },
  waterText: {
    color: '#2858A6',
    fontWeight: '700',
    fontSize: 13,
  },
});
