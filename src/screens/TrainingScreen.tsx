import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { TRAINING_DEFS, type TrainingType } from '../domain/training';
import { colors } from '../theme/colors';
import RunningAnimation from '../components/RunningAnimation';

interface Props { onNavigate: (screen: string) => void }

const TRAINING_ORDER: TrainingType[] = ['EASY_RUN', 'TEMPO', 'VO2_MAX', 'REST'];

const ZONE_COLORS: Record<string, string> = {
  Z1: '#6BCB77', Z2: '#4CAF50', Z4: '#FFD93D', Z5: '#FF6B6B',
};

export default function TrainingScreen({ onNavigate }: Props) {
  const { athlete, performTraining, totalDaysPlayed, lastTrainingDay, advanceDay } = useGameStore();
  const [msg, setMsg] = useState<string | null>(null);

  if (!athlete) return null;

  const alreadyTrained = lastTrainingDay === totalDaysPlayed;

  const handleTraining = (type: TrainingType) => {
    const result = performTraining(type);
    if (result) {
      setMsg(result);
      setTimeout(() => setMsg(null), 3000);
      return;
    }
    setMsg('✅ Entrenamiento completado');
    setTimeout(() => setMsg(null), 2000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>🏋️ ENTRENAMIENTO</Text>
      <RunningAnimation size={36} />
      {msg && (
        <View style={[styles.msgBox, { backgroundColor: msg.includes('Lesión') ? '#3D1A1A' : msg.includes('Ya entrenaste') ? '#3D3520' : '#1B3D2B' }]}>
          <Text style={[styles.msgText, { color: msg.includes('Lesión') ? '#FF6B6B' : msg.includes('Ya entrenaste') ? '#FFD93D' : '#4CAF50' }]}>{msg}</Text>
        </View>
      )}

      {alreadyTrained && (
        <View style={styles.limitWarning}>
          <Text style={styles.limitText}>⚠️ Ya entrenaste hoy. Avanzá un día para volver a entrenar.</Text>
        </View>
      )}

      <View style={styles.stateRow}>
        <View style={styles.stateBox}>
          <Text style={styles.stateLabel}>Fatiga</Text>
          <Text style={[styles.stateValue, { color: athlete.fatigue > 60 ? '#FF6B6B' : '#6BCB77' }]}>{Math.round(athlete.fatigue)}%</Text>
        </View>
        <View style={styles.stateBox}>
          <Text style={styles.stateLabel}>Forma</Text>
          <Text style={[styles.stateValue, { color: athlete.form > 60 ? '#6BCB77' : '#FFD93D' }]}>{Math.round(athlete.form)}%</Text>
        </View>
      </View>
      <View style={styles.formInfo}>
        <Text style={styles.formInfoText}>📊 La Forma mejora tu rendimiento en carrera y reduce el riesgo de lesión. Sube entrenando, baja con el tiempo.</Text>
      </View>

      {TRAINING_ORDER.map((type) => {
        const def = TRAINING_DEFS[type];
        return (
          <TouchableOpacity
            key={type}
            style={[styles.card, alreadyTrained && styles.cardDisabled]}
            onPress={() => { if (!alreadyTrained) handleTraining(type); }}
            disabled={alreadyTrained}
          >
            <View style={styles.cardHeader}>
              <View style={[styles.zoneBadge, { backgroundColor: ZONE_COLORS[def.zone] ?? '#333' }]}>
                <Text style={styles.zoneText}>{def.zone}</Text>
              </View>
              <Text style={styles.cardTitle}>{def.name}</Text>
            </View>
            <Text style={styles.cardDesc}>{def.desc}</Text>

            <View style={styles.effects}>
              {def.enduranceBoost > 0 && (
                <Text style={styles.effect}>💪 Resistencia +{def.enduranceBoost}</Text>
              )}
              {def.thresholdBoost > 0 && (
                <Text style={styles.effect}>📈 Umbral +{def.thresholdBoost}</Text>
              )}
              {def.vo2Boost > 0 && (
                <Text style={styles.effect}>🫁 VO₂ +{def.vo2Boost}</Text>
              )}
              {def.fatigueCost > 0 ? (
                <Text style={[styles.effect, { color: '#FF6B6B' }]}>🔥 Fatiga +{def.fatigueCost}</Text>
              ) : (
                <Text style={[styles.effect, { color: '#6BCB77' }]}>💚 Fatiga {def.fatigueCost}</Text>
              )}
              {def.formBonus > 0 && (
                <Text style={[styles.effect, { color: '#4ECDC4' }]}>✨ Forma +{def.formBonus}</Text>
              )}
            </View>
          </TouchableOpacity>
        );
      })}

      <TouchableOpacity style={styles.backBtn} onPress={() => onNavigate('Athlete')}>
        <Text style={styles.backBtnText}>VOLVER</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: '800', color: colors.text, marginBottom: 16, textAlign: 'center' },
  msgBox: { padding: 10, borderRadius: 8, marginBottom: 8, alignItems: 'center' },
  msgText: { fontSize: 13, fontWeight: '600' },
  limitWarning: { backgroundColor: '#3D3520', padding: 12, borderRadius: 8, marginBottom: 8, alignItems: 'center' },
  limitText: { color: '#FFD93D', fontSize: 13, fontWeight: '600', textAlign: 'center' },
  stateRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  stateBox: { flex: 1, backgroundColor: colors.surface, padding: 14, borderRadius: 12, alignItems: 'center' },
  stateLabel: { color: colors.textSecondary, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 },
  stateValue: { fontSize: 22, fontWeight: '700', marginTop: 4 },
  formInfo: { backgroundColor: colors.surfaceLight, padding: 12, borderRadius: 10, marginBottom: 16 },
  formInfoText: { color: colors.textSecondary, fontSize: 12, lineHeight: 18 },
  card: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: colors.border },
  cardDisabled: { opacity: 0.4 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  zoneBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 6 },
  zoneText: { color: '#000', fontSize: 11, fontWeight: '700' },
  cardTitle: { color: colors.text, fontSize: 18, fontWeight: '700', marginLeft: 10 },
  cardDesc: { color: colors.textSecondary, fontSize: 13, marginBottom: 8 },
  effects: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  effect: { fontSize: 12, color: colors.primaryLight, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: colors.surfaceLight, borderRadius: 6 },
  backBtn: { marginTop: 16, padding: 16, backgroundColor: colors.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  backBtnText: { color: colors.text, fontSize: 14, fontWeight: '700' },
});
