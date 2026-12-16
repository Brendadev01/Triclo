import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

// Cartão de escolha do tipo de uso (pílula ou aplicação)
export default function UsageModeCard({ mode, selected = false, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={`${mode.title}, ${mode.subtitle}`}
      onPress={onPress}
      style={[styles.card, selected && styles.cardSelected]}
    >
      <MaterialCommunityIcons name={mode.icon} size={26} color={colors.primary} />
      <View>
        <Text style={styles.title}>{mode.title}</Text>
        <Text style={styles.subtitle}>{mode.subtitle}</Text>
      </View>
      {selected && (
        <View style={styles.check}>
          <Ionicons name="checkmark" size={14} color="#FFFFFF" />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    height: 96,
    padding: 14,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    justifyContent: 'space-between',
  },
  cardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.selected,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textMuted,
  },
  check: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});