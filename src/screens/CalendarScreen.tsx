import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { getClub } from '../domain/club';
import { colors } from '../theme/colors';
import { STAFF_DEFS } from '../domain/staff';

interface Props { onNavigate: (screen: string) => void }

export default function CalendarScreen({ onNavigate }: Props) {
  const { athlete, nextRaceDays, availableRaceDistances, hiredStaff, activeSponsor } = useGameStore();

  const club = getClub(athlete?.clubId ?? null);
  const staffCost = hiredStaff.reduce((sum, st) => sum + STAFF_DEFS[st.type].monthlySalary, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📋 CALENDARIO</Text>

      {/* Next race */}
      <View style={styles.raceCard}>
        <Text style={styles.raceName}>🏁 Carrera Local</Text>
        <View style={styles.raceMeta}>
          <Text style={styles.raceMetaText}>📏 Distancias disponibles:</Text>
        </View>
        <View style={styles.distRow}>
          {availableRaceDistances.map(d => (
            <Text key={d} style={styles.distTag}>
              {d === '3K' ? '3K' : d === '5K' ? '5K' : d === '10K' ? '10K' : '21K'}
            </Text>
          ))}
        </View>
        <View style={styles.raceCountdown}>
          <Text style={styles.countdownLabel}>Falta</Text>
          <Text style={styles.countdownValue}>{nextRaceDays}</Text>
          <Text style={styles.countdownLabel}>días</Text>
        </View>
      </View>

      {/* Monthly finances */}
      <View style={styles.financeCard}>
        <Text style={styles.financeTitle}>💰 FINANZAS MENSUALES</Text>
        <View style={styles.financeRow}>
          <Text style={styles.financeLabel}>Salario club</Text>
          <Text style={styles.financeVal}>+${athlete?.clubSalary ?? 0}</Text>
        </View>
        {activeSponsor && (
          <View style={styles.financeRow}>
            <Text style={styles.financeLabel}>Sponsor</Text>
            <Text style={styles.financeVal}>+${activeSponsor.monthlyPayment}</Text>
          </View>
        )}
        {staffCost > 0 && (
          <View style={styles.financeRow}>
            <Text style={styles.financeLabel}>Staff</Text>
            <Text style={[styles.financeVal, { color: '#FF6B6B' }]}>-${staffCost}</Text>
          </View>
        )}
      </View>

      <Text style={styles.calendarHint}>Las carreras se organizan cada 15 días. Elegí distancia al correr.</Text>

      <TouchableOpacity style={styles.backBtn} onPress={() => onNavigate('Athlete')}>
        <Text style={styles.backBtnText}>VOLVER</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '800', color: colors.text, textAlign: 'center', marginBottom: 24 },
  raceCard: { backgroundColor: colors.surface, padding: 24, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: colors.border, marginBottom: 16 },
  raceName: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: 8 },
  raceMeta: { marginBottom: 6 },
  raceMetaText: { color: colors.textSecondary, fontSize: 14 },
  distRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  distTag: { backgroundColor: colors.surfaceLight, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 6, color: colors.text, fontSize: 13, fontWeight: '600' },
  raceCountdown: { alignItems: 'center', backgroundColor: colors.surfaceLight, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  countdownLabel: { color: colors.textMuted, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 },
  countdownValue: { color: '#FFD700', fontSize: 36, fontWeight: '900' },
  financeCard: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, marginBottom: 16 },
  financeTitle: { color: colors.textSecondary, fontSize: 11, fontWeight: '700', letterSpacing: 2, marginBottom: 8 },
  financeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  financeLabel: { color: colors.textSecondary, fontSize: 13 },
  financeVal: { color: colors.money, fontSize: 13, fontWeight: '700' },
  calendarHint: { color: colors.textMuted, fontSize: 12, textAlign: 'center', marginBottom: 24 },
  backBtn: { padding: 16, backgroundColor: colors.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  backBtnText: { color: colors.text, fontSize: 14, fontWeight: '700' },
});
