import { StyleSheet, Text, View } from 'react-native';
import CheckInCard from '../components/CheckInCard';
import CycleProgressCard from '../components/CycleProgressCard';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';
import WeekStrip from '../components/WeekStrip';
import { colors } from '../constants/colors';
import { useCycle } from '../context/CycleContext';
import { formatLongDate, formatTime, toDateKey } from '../utils/dateUtils';

export default function HomeScreen({ navigation }) {
  const { activeCycle, intakes, setIntake } = useCycle();

  if (!activeCycle) {
    return (
      <ScreenContainer>
        <Text style={styles.title}>Nenhum ciclo em andamento</Text>
        <Text style={styles.description}>
          Cadastre sua medicação para acompanhar o próximo ciclo.
        </Text>
        <PrimaryButton title="Iniciar novo ciclo" onPress={() => navigation.navigate('Setup')} />
      </ScreenContainer>
    );
  }

  const today = new Date();
  const todayKey = toDateKey(today);
  const isDaily = activeCycle.usageMode === 'daily';

  return (
    <ScreenContainer>
      <View>
        <Text style={styles.date}>{formatLongDate(today)}</Text>
        <Text style={styles.title}>Hoje</Text>
      </View>

      {isDaily && (
        <>
          <CheckInCard
            medicationName={activeCycle.medicationName}
            entry={intakes[todayKey]}
            onTaken={() => setIntake(todayKey, true, formatTime(new Date()))}
            onNotTaken={() => setIntake(todayKey, false)}
            onUndo={() => setIntake(todayKey, null)}
          />
          <WeekStrip intakes={intakes} today={today} />
        </>
      )}

      <CycleProgressCard
        cycle={activeCycle}
        onFinishPress={() => navigation.navigate('Register')}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  date: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textMuted,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 34,
    color: colors.text,
  },
  description: {
    fontSize: 15,
    color: colors.textMuted,
  },
});