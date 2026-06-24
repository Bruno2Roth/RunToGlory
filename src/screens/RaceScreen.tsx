import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { colors } from '../theme/colors';
import { simulateRace, type RacePhase } from '../race/raceEngine';
import { DISTANCE_METERS, RACE_DISTANCES, type RaceDistance } from '../utils/constants';
import RunningAnimation from '../components/RunningAnimation';
import { getLockedRequirements, type UnlockStats } from '../domain/distanceUnlock';

interface Props { onNavigate: (screen: string) => void }

const PHASE_BTNS: { key: RacePhase; label: string; icon: string }[] = [
  { key: 'CONSERVE', label: 'CONSERVAR', icon: '🐢' },
  { key: 'MAINTAIN', label: 'MANTENER', icon: '🚶' },
  { key: 'ATTACK', label: 'ATACAR', icon: '⚡' },
  { key: 'SPRINT', label: 'SPRINT', icon: '💥' },
];

const DISTANCE_LABELS: Record<RaceDistance, string> = {
  '1K': '1.000m', '3K': '3.000m', '5K': '5.000m', '10K': '10.000m',
  '15K': '15.000m', '21K': '21.097m', 'MARATHON': '42.195m',
};

function formatDistance(d: RaceDistance): string {
  const m = DISTANCE_METERS[d];
  if (m >= 1000) return `${(m / 1000).toFixed(d === '21K' ? 1 : 0)}KM`;
  return `${m}m`;
}

export default function RaceScreen({ onNavigate }: Props) {
  const { athlete, finishRace, availableRaceDistances, totalDaysPlayed, weeklyMileage } = useGameStore();
  const [phase, setPhase] = useState(0);
  const [choices, setChoices] = useState<RacePhase[]>([]);
  const [energy, setEnergy] = useState(100);
  const [position, setPosition] = useState(50);
  const [racing, setRacing] = useState(false);
  const [selectedDist, setSelectedDist] = useState<RaceDistance>('5K');
  const [result, setResult] = useState<{
    position: number; totalParticipants: number; time: string; prize: number; log: string[]; rankingPoints: number;
  } | null>(null);
  const [finishing, setFinishing] = useState(false);

  if (!athlete) return null;

  if (result) {
    return (
      <View style={styles.container}>
        <View style={styles.resultContent}>
          <Text style={styles.resultEmoji}>
            {result.position === 1 ? '🥇' : result.position === 2 ? '🥈' : result.position === 3 ? '🥉' : '🏁'}
          </Text>
          <Text style={styles.resultTitle}>¡Carrera completada!</Text>
          <View style={styles.resultCard}>
            <Text style={styles.resultPos}>{result.position}° de {result.totalParticipants}</Text>
            <Text style={styles.resultTime}>Tiempo: {result.time}</Text>
            <Text style={styles.resultPrize}>Premio: ${result.prize}</Text>
            <Text style={styles.resultRankPts}>🏆 +{result.rankingPoints} pts ranking</Text>
          </View>
          {result.log.map((line, i) => (
            <Text key={i} style={styles.logLine}>{line}</Text>
          ))}
          <View style={styles.gainsCard}>
            <Text style={styles.gainsTitle}>Mejora del atleta</Text>
            <Text style={styles.gainText}>✨ Experiencia +20</Text>
            <Text style={styles.gainText}>📊 Exp. en {formatDistance(selectedDist)} +1</Text>
            <Text style={styles.gainText}>🫁 VO₂ +0.1</Text>
            <Text style={styles.gainText}>💪 Confianza +2</Text>
          </View>
          <TouchableOpacity style={styles.continueBtn} onPress={() => {
            finishRace(result.position, result.prize, selectedDist);
            onNavigate('Athlete');
          }}>
            <Text style={styles.continueBtnText}>CONTINUAR</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (!racing) {
    return (
      <View style={styles.container}>
        <View style={styles.introContent}>
          <Text style={styles.introTitle}>🏁 CARRERA LOCAL</Text>

          {/* Distance picker */}
          <Text style={styles.selectLabel}>ELEGÍ LA DISTANCIA</Text>
          <ScrollView horizontal style={styles.distScroll} showsHorizontalScrollIndicator={false}>
            {RACE_DISTANCES.map((d) => {
              const locked = !availableRaceDistances.includes(d);
              const selected = selectedDist === d && !locked;
              return (
                <TouchableOpacity
                  key={d}
                  style={[
                    styles.distBtn,
                    selected && styles.distBtnActive,
                    locked && styles.distBtnLocked,
                  ]}
                  onPress={() => {
                    if (!locked) setSelectedDist(d);
                  }}
                  disabled={locked}
                >
                  <Text style={[
                    styles.distText,
                    selected && styles.distTextActive,
                    locked && styles.distTextLocked,
                  ]}>
                    {locked ? '🔒' : ''} {DISTANCE_LABELS[d]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Locked distance info */}
          {(() => {
            if (!athlete) return null;
            const stats: UnlockStats = {
              completedRaces: athlete.distanceExp as Record<RaceDistance, number>,
              weeklyMileage, weeksAtMileage: 0, totalDaysPlayed,
            };
            const lockedReqs = getLockedRequirements(selectedDist, athlete, stats);
            if (lockedReqs.length > 0) {
              return (
                <View style={styles.lockedCard}>
                  <Text style={styles.lockedTitle}>🔒 Distancia bloqueada</Text>
                  {lockedReqs.map((r, i) => <Text key={i} style={styles.lockedReq}>{r}</Text>)}
                </View>
              );
            }
            return null;
          })()}

          <View style={styles.introInfo}>
            <Text style={styles.introInfoText}>📏 {formatDistance(selectedDist)}</Text>
            <Text style={styles.introInfoText}>👥 100 corredores</Text>
            <Text style={styles.introInfoText}>🏅 Exp: {athlete?.distanceExp?.[selectedDist] ?? 0} carreras</Text>
          </View>
          <View style={styles.introState}>
            <Text style={styles.introStateText}>Fatiga: {Math.round(athlete.fatigue)}%</Text>
            <Text style={styles.introStateText}>Forma: {Math.round(athlete.form)}%</Text>
          </View>
          <Text style={styles.introHint}>La carrera dura 4 fases. Elegí bien tu estrategia.</Text>
          <TouchableOpacity style={styles.startBtn} onPress={() => {
            setRacing(true);
            setPhase(0);
            setChoices([]);
            setEnergy(100);
            setPosition(50);
            setFinishing(false);
          }}>
            <Text style={styles.startBtnText}>COMENZAR CARRERA</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.backBtn} onPress={() => onNavigate('Athlete')}>
            <Text style={styles.backBtnText}>VOLVER</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const isLastPhase = phase >= 3;
  const availableButtons = PHASE_BTNS.filter(b => b.key !== 'SPRINT' || isLastPhase);

  const handleChoice = (choice: RacePhase) => {
    const cost: Record<RacePhase, number> = { CONSERVE: 5, MAINTAIN: 15, ATTACK: 25, SPRINT: 40 };
    const newEnergy = Math.max(0, energy - cost[choice]);
    setEnergy(newEnergy);

    const newChoices = [...choices, choice];
    setChoices(newChoices);

    if (isLastPhase) {
      const outcome = simulateRace(athlete, newChoices, selectedDist);
      setResult({ position: outcome.position, totalParticipants: outcome.totalParticipants, time: outcome.time, prize: outcome.prize, log: outcome.log, rankingPoints: outcome.rankingPoints });
      setRacing(false);
    } else {
      setPhase(phase + 1);
      const posChanges: Record<RacePhase, number> = { CONSERVE: 3, MAINTAIN: 0, ATTACK: -3, SPRINT: -6 };
      setPosition(p => Math.max(1, Math.min(100, p + posChanges[choice] + Math.floor(Math.random() * 5) - 2)));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.raceContent}>
        <Text style={styles.raceTitle}>⚡ {formatDistance(selectedDist)}</Text>
        <RunningAnimation size={40} />

        <View style={styles.raceInfoBar}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Energía</Text>
            <Text style={[styles.infoValue, { color: energy > 50 ? '#6BCB77' : '#FF6B6B' }]}>{energy}%</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Posición</Text>
            <Text style={styles.infoValue}>#{position}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Fase</Text>
            <Text style={styles.infoValue}>{phase + 1}/4</Text>
          </View>
        </View>

        <View style={styles.energyBg}>
          <View style={[styles.energyFill, { width: `${energy}%` }]} />
        </View>

        <View style={styles.dots}>
          {[0, 1, 2, 3].map(i => (
            <View key={i} style={[styles.dot, i < phase ? styles.dotDone : i === phase ? styles.dotActive : {}]} />
          ))}
        </View>

        <Text style={styles.chooseText}>Elegí tu estrategia:</Text>

        {availableButtons.map((b) => (
          <TouchableOpacity
            key={b.key}
            style={styles.phaseBtn}
            onPress={() => handleChoice(b.key)}
          >
            <Text style={styles.phaseIcon}>{b.icon}</Text>
            <Text style={styles.phaseLabel}>{b.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  introContent: { flex: 1, justifyContent: 'center', padding: 24 },
  introTitle: { fontSize: 28, fontWeight: '900', color: colors.text, textAlign: 'center', marginBottom: 20 },
  selectLabel: { color: colors.textSecondary, fontSize: 12, fontWeight: '700', letterSpacing: 2, textAlign: 'center', marginBottom: 8 },
  distScroll: { marginBottom: 12 },
  distBtn: { paddingHorizontal: 14, paddingVertical: 10, backgroundColor: colors.surface, borderRadius: 8, borderWidth: 1, borderColor: colors.border, marginRight: 8, minWidth: 80, alignItems: 'center' },
  distBtnActive: { backgroundColor: colors.primary, borderColor: colors.primaryLight },
  distBtnLocked: { opacity: 0.5 },
  distText: { color: colors.textSecondary, fontSize: 13, fontWeight: '600' },
  distTextActive: { color: '#fff' },
  distTextLocked: { color: colors.textMuted },
  lockedCard: { backgroundColor: '#2D1B1B', padding: 12, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: '#5C2A2A' },
  lockedTitle: { color: '#FF6B6B', fontSize: 13, fontWeight: '700', marginBottom: 4 },
  lockedReq: { color: '#FF6B6B', fontSize: 11, marginBottom: 2 },
  introInfo: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, marginBottom: 12 },
  introInfoText: { color: colors.textSecondary, fontSize: 15, marginBottom: 6 },
  introState: { backgroundColor: colors.surface, padding: 12, borderRadius: 12, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-around' },
  introStateText: { color: colors.text, fontSize: 14 },
  introHint: { color: colors.textMuted, fontSize: 13, textAlign: 'center', marginBottom: 20 },
  startBtn: { backgroundColor: '#2E7D32', padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 8 },
  startBtnText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 1 },
  backBtn: { padding: 14, backgroundColor: colors.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  backBtnText: { color: colors.text, fontSize: 14, fontWeight: '700' },
  raceContent: { flex: 1, padding: 16, justifyContent: 'center' },
  raceTitle: { fontSize: 24, fontWeight: '900', color: '#4CAF50', textAlign: 'center', marginBottom: 16 },
  raceInfoBar: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: colors.surface, padding: 14, borderRadius: 12, marginBottom: 8 },
  infoItem: { alignItems: 'center' },
  infoLabel: { color: colors.textSecondary, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 },
  infoValue: { color: colors.text, fontSize: 20, fontWeight: '700', marginTop: 2 },
  energyBg: { height: 8, backgroundColor: colors.surfaceLight, borderRadius: 4, marginBottom: 16 },
  energyFill: { height: 8, borderRadius: 4, backgroundColor: '#6BCB77' },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 24 },
  dot: { width: 14, height: 14, borderRadius: 7, backgroundColor: colors.surfaceLight },
  dotDone: { backgroundColor: '#2E7D32' },
  dotActive: { backgroundColor: '#4CAF50' },
  chooseText: { color: colors.textSecondary, textAlign: 'center', marginBottom: 16, fontSize: 14 },
  phaseBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, padding: 16, borderRadius: 12, marginBottom: 8, borderWidth: 1, borderColor: colors.border },
  phaseIcon: { fontSize: 22, marginRight: 12 },
  phaseLabel: { color: colors.text, fontSize: 16, fontWeight: '700' },
  resultContent: { flex: 1, justifyContent: 'center', padding: 24 },
  resultEmoji: { fontSize: 64, textAlign: 'center', marginBottom: 8 },
  resultTitle: { fontSize: 22, fontWeight: '800', color: colors.text, textAlign: 'center', marginBottom: 20 },
  resultCard: { backgroundColor: colors.surface, padding: 20, borderRadius: 16, alignItems: 'center', marginBottom: 12 },
  resultPos: { fontSize: 28, fontWeight: '800', color: colors.text },
  resultTime: { color: colors.textSecondary, fontSize: 16, marginTop: 4 },
  resultPrize: { color: '#FFD700', fontSize: 20, fontWeight: '700', marginTop: 8 },
  resultRankPts: { color: '#7C3AED', fontSize: 14, fontWeight: '600', marginTop: 4 },
  logLine: { color: colors.textMuted, fontSize: 11, textAlign: 'center', marginTop: 2 },
  gainsCard: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, marginBottom: 20 },
  gainsTitle: { color: colors.textSecondary, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 },
  gainText: { color: colors.text, fontSize: 14, marginBottom: 4 },
  continueBtn: { backgroundColor: '#2E7D32', padding: 18, borderRadius: 12, alignItems: 'center' },
  continueBtnText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 1 },
});
