import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { getIntakeStatus } from '../utils/calendarUtils';
import { addDays, toDateKey, WEEKDAY_SHORT } from '../utils/dateUtils';

const DAYS_SHOWN = 7;
const STATUS_TEXT = { taken: 'tomou', missed: 'não tomou', none: 'sem registro' };

function pluralize(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`;
}

// Cada dia tem formato diferente (marca preenchida, contorno vermelho ou vazio),
// então o status não depende só da cor.
function DayBadge({ status, isToday }) {
  if (status === 'taken') {
    return (
      <View style={[styles.circle, styles.circleTaken]}>
        <Ionicons name="checkmark" size={18} color="#FFFFFF" />
      </View>
    );
  }
  if (status === 'missed') {
    return (
      <View style={[styles.circle, styles.circleMissed]}>
        <Ionicons name="close" size={18} color={colors.danger} />
      </View>
    );
  }
  return <View style={[styles.circle, isToday ? styles.circleToday : styles.circleEmpty]} />;
}

export default function WeekStrip({ intakes, today }) {
  const days = Array.from({ length: DAYS_SHOWN }, (_, index) => {
    const date = addDays(today, index - (DAYS_SHOWN - 1));
    const key = toDateKey(date);
    return {
      key,
      label: WEEKDAY_SHORT[date.getDay()],
      status: getIntakeStatus(intakes, key),
      isToday: index === DAYS_SHOWN - 1,
    };
  });

  const takenCount = days.filter((day) => day.status === 'taken').length;
  const missedCount = days.filter((day) => day.status === 'missed').length;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Últimos dias</Text>
        <Text style={styles.summary}>
          {pluralize(takenCount, 'tomado', 'tomados')} · {missedCount} não{' '}
          {missedCount === 1 ? 'tomado' : 'tomados'}
        </Text>
      </View>

      <View style={styles.row}>
        {days.map((day) => (
          <View
            key={day.key}
            accessible
            accessibilityLabel={`${day.label}${day.isToday ? ' (hoje)' : ''}: ${STATUS_TEXT[day.status]}`}
            style={styles.day}
          >
            <Text style={[styles.dayLabel, day.isToday && styles.dayLabelToday]}>
              {day.label}
            </Text>
            <DayBadge status={day.status} isToday={day.isToday} />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    padding: 18,
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  summary: {
    fontSize: 13,
    color: colors.textMuted,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  day: {
    alignItems: 'center',
    gap: 6,
  },
  dayLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textMuted,
  },
  dayLabelToday: {
    fontWeight: '700',
    color: colors.primary,
  },
  circle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleTaken: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  circleMissed: {
    backgroundColor: colors.surface,
    borderColor: colors.danger,
  },
  circleToday: {
    backgroundColor: colors.surface,
    borderColor: colors.primary,
  },
  circleEmpty: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
});