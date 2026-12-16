import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { colors } from '../constants/colors';
import { formatDate } from '../utils/dateUtils';

// Mostra a próxima aplicação (início + 3 meses) e permite ajustar a data.
export default function NextApplicationCard({ date, isAdjusted, minimumDate, onChange }) {
  const [isPickerVisible, setIsPickerVisible] = useState(false);

  const handleValueChange = (event, selectedDate) => {
    setIsPickerVisible(false);
    onChange(selectedDate);
  };

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.flex}>
          <Text style={styles.label}>Próxima aplicação</Text>
          <Text style={styles.date}>{formatDate(date)}</Text>
          <Text style={styles.hint}>
            {isAdjusted ? 'Data ajustada por você' : 'A cada 3 meses'}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ajustar a data da próxima aplicação"
          onPress={() => setIsPickerVisible(true)}
          style={styles.adjustButton}
        >
          <Text style={styles.adjustText}>Ajustar</Text>
        </Pressable>
      </View>

      {isPickerVisible && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          minimumDate={minimumDate}
          onValueChange={handleValueChange}
          onDismiss={() => setIsPickerVisible(false)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  label: {
    fontSize: 13,
    color: colors.textMuted,
  },
  date: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginVertical: 2,
  },
  hint: {
    fontSize: 13,
    color: colors.textMuted,
  },
  adjustButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  adjustText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
    textDecorationLine: 'underline',
  },
});