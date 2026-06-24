import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { getCountry } from '../domain/country';
import { colors } from '../theme/colors';

interface Props { onNavigate: (screen: string) => void }

function getRankLabel(rank: number): string {
  if (rank <= 10) return '🌟 Élite Nacional';
  if (rank <= 50) return '🥇 Primera División';
  if (rank <= 100) return '🥈 Segunda División';
  if (rank <= 200) return '🥉 Tercera División';
  if (rank <= 500) return '💪 Regional';
  return '🏃 Aficionado';
}

function getNextMilestone(rank: number): { target: number; label: string } | null {
  if (rank > 500) return { target: 500, label: 'Regional (top 500)' };
  if (rank > 200) return { target: 200, label: 'Tercera División (top 200)' };
  if (rank > 100) return { target: 100, label: 'Segunda División (top 100)' };
  if (rank > 50) return { target: 50, label: 'Primera División (top 50)' };
  if (rank > 10) return { target: 10, label: 'Élite Nacional (top 10)' };
  return null;
}

export default function RankingScreen({ onNavigate }: Props) {
  const { athlete, raceHistory } = useGameStore();
  if (!athlete) return null;

  const country = getCountry(athlete.countryId);
  const nextMilestone = getNextMilestone(athlete.nationalRank);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>🏆 RANKING NACIONAL</Text>

      {/* Current rank */}
      <View style={styles.rankCard}>
        <Text style={styles.rankLabel}>{country?.name ?? '?'}</Text>
        <Text style={styles.rankNumber}>#{athlete.nationalRank}</Text>
        <Text style={styles.rankDesc}>{getRankLabel(athlete.nationalRank)}</Text>
        <Text style={styles.rankPoints}>{athlete.rankingPoints} pts</Text>
      </View>

      {/* Progress to next milestone */}
      {nextMilestone && (
        <View style={styles.milestoneCard}>
          <Text style={styles.milestoneTitle}>PRÓXIMO HITO</Text>
          <Text style={styles.milestoneLabel}>{nextMilestone.label}</Text>
          <Text style={styles.milestoneNeed}>Faltan {athlete.nationalRank - nextMilestone.target} posiciones</Text>
        </View>
      )}

      {/* Race history */}
      <Text style={styles.sectionTitle}>HISTORIAL RECIENTE</Text>
      {raceHistory.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>Todavía no corriste ninguna carrera</Text>
        </View>
      ) : (
        [...raceHistory].reverse().slice(0, 10).map((race, i) => (
          <View key={i} style={styles.historyRow}>
            <Text style={styles.historyPos}>{race.position}°</Text>
            <Text style={styles.historyName}>{race.raceName}</Text>
            <Text style={[styles.historyPrize, { color: race.position === 1 ? colors.gold : race.position <= 3 ? colors.silver : colors.textMuted }]}>
              ${race.prize}
            </Text>
          </View>
        ))
      )}

      {/* Ranking explanation */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>📊 Cómo funciona</Text>
        <Text style={styles.infoText}>Ganás puntos según tu posición en cada carrera. A más puntos, mejor ranking. Corré carreras largas para ganar más puntos.</Text>
      </View>

      <TouchableOpacity style={styles.backBtn} onPress={() => onNavigate('Athlete')}>
        <Text style={styles.backBtnText}>VOLVER</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: '800', color: colors.text, textAlign: 'center', marginBottom: 16 },
  rankCard: { backgroundColor: colors.surface, padding: 24, borderRadius: 16, borderWidth: 2, borderColor: colors.gold, alignItems: 'center', marginBottom: 12 },
  rankLabel: { color: colors.textSecondary, fontSize: 14, marginBottom: 4 },
  rankNumber: { color: colors.gold, fontSize: 48, fontWeight: '900' },
  rankDesc: { color: colors.text, fontSize: 16, fontWeight: '600', marginTop: 4 },
  rankPoints: { color: colors.textMuted, fontSize: 13, marginTop: 4 },
  milestoneCard: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.primary, marginBottom: 16 },
  milestoneTitle: { color: colors.primaryLight, fontSize: 11, fontWeight: '700', letterSpacing: 2 },
  milestoneLabel: { color: colors.text, fontSize: 16, fontWeight: '600', marginTop: 4 },
  milestoneNeed: { color: colors.textSecondary, fontSize: 13, marginTop: 2 },
  sectionTitle: { color: colors.textSecondary, fontSize: 12, fontWeight: '700', letterSpacing: 2, marginBottom: 8 },
  emptyCard: { backgroundColor: colors.surface, padding: 20, borderRadius: 12, alignItems: 'center', marginBottom: 12 },
  emptyText: { color: colors.textMuted, fontSize: 14 },
  historyRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, padding: 12, borderRadius: 8, marginBottom: 4 },
  historyPos: { color: colors.text, fontSize: 16, fontWeight: '700', width: 36 },
  historyName: { flex: 1, color: colors.text, fontSize: 14 },
  historyPrize: { fontSize: 14, fontWeight: '600' },
  infoCard: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, marginBottom: 16, marginTop: 8 },
  infoTitle: { color: colors.textSecondary, fontSize: 12, fontWeight: '700', marginBottom: 4 },
  infoText: { color: colors.textMuted, fontSize: 13, lineHeight: 18 },
  backBtn: { padding: 16, backgroundColor: colors.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  backBtnText: { color: colors.text, fontSize: 14, fontWeight: '700' },
});
