import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/colors';
import { daysBetween, formatDate } from '../utils/dateUtils';

export default function CycleProgressCard({ cycle, onFinishPress }) {
  const totalDays = daysBetween(cycle.startDate, cycle.endDate);
  const elapsedDays = daysBetween(cycle.startDate, new Date()) + 1;
  const currentDay = Math.min(Math.max(elapsedDays, 1), totalDays);
  const progress = totalDays > 0 ? currentDay / totalDays : 0;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.medication}>{cycle.medicationName}</Text>
        <Text style={styles.day}>
          Dia {currentDay}
          <Text style={styles.total}> de {totalDays}</Text>
        </Text>
      </View>

      <View style={styles.track}>
        <View style={[styles.fill, { width: `${progress * 100}%` }]} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Fim previsto em {formatDate(cycle.endDate)}</Text>
        <Pressable accessibilityRole="button" onPress={onFinishPress} style={styles.finishButton}>
          <Text style={styles.finishText}>Registrar fim do ciclo ›</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primary,
    borderRadius: 22,
    padding: 18,
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: 8,
  },
  medication: {
    flexShrink: 1,
    fontSize: 14,
    color: '#FFFFFF',
  },
  day: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  total: {
    fontSize: 14,
    fontWeight: '500',
  },
  track: {
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.3)',
    overflow: 'hidden',
  },
  fill: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primaryLight,
  },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  footerText: {
    fontSize: 13,
    color: '#FFFFFF',
  },
  finishButton: {
    minHeight: 44,
    justifyContent: 'center',
  },
  finishText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    textDecorationLine: 'underline',
  },
});