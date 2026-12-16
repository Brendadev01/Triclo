import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import DateField from '../components/DateField';
import NextApplicationCard from '../components/NextApplicationCard';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';
import TextField from '../components/TextField';
import UsageModeCard from '../components/UsageModeCard';
import { colors } from '../constants/colors';
import { DEFAULT_USAGE_MODE, USAGE_MODES } from '../constants/usageModes';
import { useCycle } from '../context/CycleContext';
import { addDays, addMonths } from '../utils/dateUtils';

const CYCLE_MONTHS = 3;

export default function SetupScreen({ navigation }) {
  const { startCycle } = useCycle();
  const [medicationName, setMedicationName] = useState('');
  const [usageMode, setUsageMode] = useState(DEFAULT_USAGE_MODE);
  const [startDate, setStartDate] = useState(new Date());
  // Só usado na aplicação: data que a pessoa ajustou para a próxima aplicação
  const [adjustedEndDate, setAdjustedEndDate] = useState(null);

  const mode = USAGE_MODES.find((item) => item.id === usageMode);
  const isQuarterly = usageMode === 'quarterly';
  // O término é sempre calculado (início + 3 meses), a menos que tenha sido ajustado
  const endDate = adjustedEndDate ?? addMonths(startDate, CYCLE_MONTHS);
  const canSubmit = medicationName.trim().length > 0;

  const handleModeChange = (modeId) => {
    setUsageMode(modeId);
    setAdjustedEndDate(null);
  };

  const handleStartDateChange = (date) => {
    setStartDate(date);
    setAdjustedEndDate(null);
  };

  const handleSubmit = async () => {
    await startCycle({
      medicationName: medicationName.trim(),
      usageMode,
      startDate,
      endDate,
    });
    navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  return (
    <ScreenContainer>
      <View>
        <Text style={styles.eyebrow}>CONFIGURAÇÃO INICIAL</Text>
        <Text style={styles.title}>Vamos configurar seu anticoncepcional</Text>
      </View>

      <TextField
        label="Nome da medicação"
        placeholder="Ex.: nome do anticoncepcional"
        value={medicationName}
        onChangeText={setMedicationName}
        autoCapitalize="words"
        returnKeyType="done"
      />

      <View style={styles.group}>
        <Text style={styles.groupLabel}>Como você usa?</Text>
        <View style={styles.row}>
          {USAGE_MODES.map((item) => (
            <UsageModeCard
              key={item.id}
              mode={item}
              selected={usageMode === item.id}
              onPress={() => handleModeChange(item.id)}
            />
          ))}
        </View>
      </View>

      <View style={styles.dateGroup}>
        <DateField
          label={mode.dateLabel}
          value={startDate}
          onChange={handleStartDateChange}
        />
        <Text style={styles.hint}>{mode.dateHint}</Text>
      </View>

      {isQuarterly && (
        <NextApplicationCard
          date={endDate}
          isAdjusted={adjustedEndDate !== null}
          minimumDate={addDays(startDate, 1)}
          onChange={setAdjustedEndDate}
        />
      )}

      <View style={styles.spacer} />

      <PrimaryButton title="Começar" onPress={handleSubmit} disabled={!canSubmit} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 34,
    color: colors.text,
  },
  group: {
    gap: 8,
  },
  groupLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  dateGroup: {
    gap: 6,
  },
  hint: {
    fontSize: 13,
    color: colors.textMuted,
  },
  spacer: {
    flex: 1,
  },
});