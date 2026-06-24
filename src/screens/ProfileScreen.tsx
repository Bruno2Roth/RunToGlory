import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { colors } from '../theme/colors';
import { COUNTRIES } from '../domain/country';
import { getAgeCategory } from '../domain/athlete';

interface Props { onNavigate: (screen: string) => void }

function Bar({ label, value, max = 100, color = colors.primaryLight }: { label: string; value: number; max?: number; color?: string }) {
  const pct = Math.min(value / max, 1);
  return (
    <View style={styles.barRow}>
      <Text style={styles.barLabel}>{label}</Text>
      <View style={styles.barBg}><View style={[styles.barFill, { width: `${pct * 100}%`, backgroundColor: color }]} /></View>
      <Text style={styles.barVal}>{Math.round(value)}</Text>
    </View>
  );
}

export default function ProfileScreen({ onNavigate }: Props) {
  const { athlete } = useGameStore();
  if (!athlete) return null;

  const country = COUNTRIES.find(c => c.id === athlete.countryId);
  const genPct = Math.round(
    (athlete.speed / athlete.geneticSpeed + athlete.endurance / athlete.geneticEndurance +
      athlete.vo2max / athlete.geneticVo2max + athlete.threshold / athlete.geneticThreshold +
      athlete.economy / athlete.geneticEconomy) / 5 * 100
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      <Text style={styles.title}>👤 PERFIL</Text>

      <View style={styles.header}>
        <Text style={styles.name}>{athlete.firstName} {athlete.lastName}</Text>
        <Text style={styles.info}>{country?.name} · {athlete.age} años · {getAgeCategory(athlete.age)}</Text>
        <View style={styles.archBadge}><Text style={styles.archText}>🧬 {athlete.archetype}</Text></View>
        <Text style={styles.potText}>Potencial desarrollado: {genPct}%</Text>
      </View>

      <Text style={styles.secTitle}>Físicos</Text>
      <View style={styles.sec}>
        <Bar label="Velocidad" value={athlete.speed} max={athlete.geneticSpeed} color={colors.secondary} />
        <Bar label="Resistencia" value={athlete.endurance} max={athlete.geneticEndurance} color={colors.primaryLight} />
        <Bar label="VO₂" value={athlete.vo2max} max={athlete.geneticVo2max} color={colors.exp} />
        <Bar label="Umbral" value={athlete.threshold} max={athlete.geneticThreshold} color={colors.warning} />
        <Bar label="Economía" value={athlete.economy} max={athlete.geneticEconomy} color={colors.form} />
        <Bar label="Fuerza" value={athlete.strength} max={athlete.geneticStrength} color={colors.secondaryLight} />
        <Bar label="Recup." value={athlete.recovery} max={athlete.geneticRecovery} color={colors.success} />
      </View>

      <Text style={styles.secTitle}>Mental</Text>
      <View style={styles.sec}>
        <Bar label="Disciplina" value={athlete.discipline} color={colors.secondary} />
        <Bar label="Motivación" value={athlete.motivation} color={colors.secondary} />
        <Bar label="Confianza" value={athlete.confidence} color={colors.secondary} />
        <Bar label="Race IQ" value={athlete.raceIq} color={colors.secondary} />
      </View>

      <Text style={styles.secTitle}>Genética (límite máximo)</Text>
      <View style={styles.sec}>
        <Bar label="Vel potencial" value={athlete.geneticSpeed} color={colors.secondary} />
        <Bar label="Res potencial" value={athlete.geneticEndurance} color={colors.primaryLight} />
        <Bar label="VO₂ potencial" value={athlete.geneticVo2max} color={colors.exp} />
        <Bar label="Lesión" value={athlete.injuryRisk} color={colors.danger} />
      </View>

      <Text style={styles.secTitle}>Carrera</Text>
      <View style={styles.sec}>
        <Text style={styles.statRow}>🏆 Victorias: {athlete.wins} · Podios: {athlete.podiums}</Text>
        <Text style={styles.statRow}>🏃 Carreras: {athlete.totalRaces} · Ranking: #{athlete.worldRank}</Text>
        <Text style={styles.statRow}>📊 Experiencia: {athlete.experience} · Popularidad: {Math.round(athlete.popularity)}</Text>
        <Text style={styles.statRow}>💰 Dinero: ${athlete.money} · Ganado: ${athlete.totalEarnings}</Text>
      </View>

      <TouchableOpacity style={styles.backBtn} onPress={() => onNavigate('Athlete')}>
        <Text style={styles.backBtnText}>VOLVER</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  title: { fontSize: 24, fontWeight: '800', color: colors.text, textAlign: 'center', marginBottom: 16 },
  header: { alignItems: 'center', marginBottom: 16 },
  name: { fontSize: 24, fontWeight: '800', color: colors.text },
  info: { color: colors.textSecondary, fontSize: 14, marginTop: 4 },
  archBadge: { marginTop: 8, backgroundColor: colors.surface, paddingHorizontal: 16, paddingVertical: 4, borderRadius: 16, borderWidth: 1, borderColor: colors.primary },
  archText: { color: colors.primaryLight, fontSize: 12, fontWeight: '600' },
  potText: { color: colors.textMuted, fontSize: 12, marginTop: 4 },
  secTitle: { color: colors.textSecondary, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1, marginTop: 12, marginBottom: 6 },
  sec: { backgroundColor: colors.surface, padding: 12, borderRadius: 10, marginBottom: 4 },
  barRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  barLabel: { color: colors.textSecondary, width: 70, fontSize: 12 },
  barBg: { flex: 1, height: 6, backgroundColor: colors.surfaceLight, borderRadius: 3, marginHorizontal: 8 },
  barFill: { height: 6, borderRadius: 3 },
  barVal: { color: colors.text, width: 26, textAlign: 'right', fontSize: 12, fontWeight: '600' },
  statRow: { color: colors.textSecondary, fontSize: 13, marginBottom: 4 },
  backBtn: { marginTop: 16, padding: 16, backgroundColor: colors.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  backBtnText: { color: colors.text, fontSize: 14, fontWeight: '700' },
});
