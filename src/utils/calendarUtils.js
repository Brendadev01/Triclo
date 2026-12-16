import { toDateKey } from './dateUtils';

// Retorna 'taken' (tomou), 'missed' (não tomou) ou 'none' (sem registro)
export function getIntakeStatus(intakes, dateKey) {
  const entry = intakes[dateKey];
  if (!entry) return 'none';
  return entry.taken ? 'taken' : 'missed';
}

// Menstruação em andamento (sem data de fim) vale até hoje
export function findPeriodOnDate(periods, dateKey, todayKey) {
  return (
    periods.find(
      (period) => dateKey >= period.startDate && dateKey <= (period.endDate ?? todayKey)
    ) ?? null
  );
}

export function isDateInCycle(cycle, dateKey) {
  if (!cycle) return false;
  return dateKey >= toDateKey(cycle.startDate) && dateKey <= toDateKey(cycle.endDate);
}