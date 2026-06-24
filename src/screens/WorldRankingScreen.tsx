import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { colors } from '../theme/colors';
import { getCountry } from '../domain/country';

interface Props { onNavigate: (screen: string) => void }

export default function WorldRankingScreen({ onNavigate }: Props) {
  const { worldRunners } = useGameStore();

  const top100 = useMemo(() => {
    if (!worldRunners) return [];
    return worldRunners
      .filter(r => !r.retired)
      .sort((a, b) => b.rankingPoints - a.rankingPoints)
      .slice(0, 100);
  }, [worldRunners]);

  const legends = useMemo(() => {
    if (!worldRunners) return [];
    return worldRunners.filter(r => r.isLegend);
  }, [worldRunners]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>🌍 RANKING MUNDIAL</Text>

      {/* Legends section */}
      {legends.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>🌟 LEYENDAS VIVAS</Text>
          {legends.map((r) => {
            const country = getCountry(r.countryId);
            return (
              <View key={r.id} style={styles.legendCard}>
                <View style={styles.legendLeft}>
                  <Text style={styles.legendName}>{r.firstName} {r.lastName}</Text>
                  <Text style={styles.legendInfo}>{country?.name} · {r.specialization} · {r.age} años</Text>
                </View>
                <View style={styles.legendBadge}>
                  <Text style={styles.legendBadgeText}>🏆 LEYENDA</Text>
                </View>
              </View>
            );
          })}
        </>
      )}

      <Text style={styles.sectionTitle}>🏆 TOP 100 MUNDIAL</Text>
      {top100.map((r, i) => {
        const country = getCountry(r.countryId);
        const rankColor = i === 0 ? colors.gold : i === 1 ? colors.silver : i === 2 ? colors.bronze : colors.textMuted;
        return (
          <View key={r.id} style={[styles.row, i < 3 && styles.rowTop]}>
            <Text style={[styles.rank, { color: rankColor }]}>#{i + 1}</Text>
            <View style={styles.runnerInfo}>
              <Text style={styles.runnerName}>{r.firstName} {r.lastName}</Text>
              <Text style={styles.runnerDetail}>
                {country?.name ?? '?'} · {r.age} años · {r.specialization}
                {r.isLegend ? ' ⭐' : ''}
              </Text>
            </View>
            <Text style={styles.points}>{r.rankingPoints.toLocaleString()}</Text>
          </View>
        );
      })}

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>📊 Cómo funciona</Text>
        <Text style={styles.infoText}>Hay 300 corredores activos en el mundo. Todos entrenan, envejecen y compiten. Cada 60 días aparecen nuevos talentos. Los récords mundiales se rompen en las grandes carreras.</Text>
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
  sectionTitle: { color: colors.textSecondary, fontSize: 12, fontWeight: '700', letterSpacing: 2, marginBottom: 8, marginTop: 8 },
  legendCard: { flexDirection: 'row', backgroundColor: '#1B3D2B', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.gold, marginBottom: 6, alignItems: 'center' },
  legendLeft: { flex: 1 },
  legendName: { color: colors.gold, fontSize: 15, fontWeight: '700' },
  legendInfo: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
  legendBadge: { backgroundColor: colors.gold, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  legendBadgeText: { color: '#000', fontSize: 10, fontWeight: '800' },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, padding: 10, borderRadius: 8, marginBottom: 3 },
  rowTop: { borderWidth: 1, borderColor: colors.gold },
  rank: { fontSize: 14, fontWeight: '800', width: 36 },
  runnerInfo: { flex: 1 },
  runnerName: { color: colors.text, fontSize: 14, fontWeight: '600' },
  runnerDetail: { color: colors.textSecondary, fontSize: 11, marginTop: 1 },
  points: { color: colors.primaryLight, fontSize: 12, fontWeight: '700' },
  infoCard: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, marginTop: 16, marginBottom: 16 },
  infoTitle: { color: colors.textSecondary, fontSize: 12, fontWeight: '700', marginBottom: 4 },
  infoText: { color: colors.textMuted, fontSize: 13, lineHeight: 18 },
  backBtn: { padding: 16, backgroundColor: colors.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  backBtnText: { color: colors.text, fontSize: 14, fontWeight: '700' },
});
