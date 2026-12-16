import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { FORGOT_DOSE_NOTICE } from '../constants/messages';
import HealthNotice from './HealthNotice';
import PrimaryButton from './PrimaryButton';

// \u00A0 é um espaço que não quebra linha: mantém "às 18:54" sempre junto.
const NBSP = '\u00A0';

// Cartão do check-in diário: pergunta, resultado "tomou" ou resultado "não tomou".
export default function CheckInCard({ medicationName, entry, onTaken, onNotTaken, onUndo }) {
  // Pede confirmação antes de apagar o registro, para evitar toques acidentais
  const confirmUndo = () => {
    Alert.alert(
      'Desfazer o registro de hoje?',
      'O registro será removido e você poderá marcar de novo.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Desfazer', style: 'destructive', onPress: onUndo },
      ]
    );
  };

  if (entry) {
    const taken = entry.taken;
    const timeText = entry.time ? ` às${NBSP}${entry.time}` : '';

    return (
      <View style={[styles.card, taken ? styles.cardTaken : styles.cardMissed]}>
        <View style={styles.resultRow}>
          <View
            style={[
              styles.badge,
              {
                backgroundColor: taken ? colors.primary : colors.surface,
                borderColor: taken ? colors.primary : colors.danger,
              },
            ]}
          >
            <Ionicons
              name={taken ? 'checkmark' : 'close'}
              size={26}
              color={taken ? '#FFFFFF' : colors.danger}
            />
          </View>
          <View style={styles.flex}>
            <Text style={styles.resultTitle}>
              {taken ? `Tomada hoje${timeText}` : 'Hoje: não tomou'}
            </Text>
            <Text style={styles.resultText}>
              {taken ? 'Tudo certo por hoje!' : 'Registrado. Desfaça, se foi engano.'}
            </Text>
          </View>
          <Pressable accessibilityRole="button" onPress={confirmUndo} style={styles.undoButton}>
            <Text style={styles.undoText}>Desfazer</Text>
          </Pressable>
        </View>
        {!taken && <HealthNotice message={FORGOT_DOSE_NOTICE} />}
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="pill" size={18} color={colors.textMuted} />
        <Text style={styles.headerText}>{medicationName} · Hoje</Text>
      </View>
      <Text style={styles.question}>Você tomou a medicação hoje?</Text>
      <View style={styles.actions}>
        <PrimaryButton title="Tomei" icon="checkmark" onPress={onTaken} style={styles.flex} />
        <PrimaryButton
          title="Não tomei"
          variant="outline"
          onPress={onNotTaken}
          style={styles.flex}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: colors.surface,
    padding: 18,
    gap: 12,
  },
  cardTaken: {
    backgroundColor: colors.selected,
    borderColor: colors.primary,
  },
  cardMissed: {
    borderColor: colors.danger,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textMuted,
  },
  question: {
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
    color: colors.text,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
  },
  resultText: {
    fontSize: 14,
    color: colors.textMuted,
  },
  undoButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  undoText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
    textDecorationLine: 'underline',
  },
});