import { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, ScrollView } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { colors } from '../theme/colors';
import { testRace } from '../race/raceEngine';
import { DISTANCE_METERS, type RaceDistance } from '../utils/constants';
import type { Archetype } from '../domain/genetics';
import { getClub } from '../domain/club';

interface Props { onNavigate: (screen: string) => void }

const ARCHETYPE_LABELS: Record<Archetype | string, string> = {
  SPRINTER: 'Velocista',
  ENDURANCE: 'Fondista',
  ALL_ROUNDER: 'Todo terreno',
  CLIMBER: 'Escalador',
  PUNCHER: 'Puncheur',
  ATTRIBUTE: 'Técnico',
};

const ARCHETYPE_ICONS: Record<Archetype | string, string> = {
  SPRINTER: '💥',
  ENDURANCE: '🏔️',
  ALL_ROUNDER: '⚖️',
  CLIMBER: '⛰️',
  PUNCHER: '⚡',
  ATTRIBUTE: '🎯',
};

const TUTORIAL_DATA: Record<string, { title: string; coachLines: string[] }> = {
  WELCOME: {
    title: '🏁 RUN TO GLORY',
    coachLines: [
      '¡Bienvenido, joven atleta!',
      'Tenés 16 años y un talento en bruto que pulir.',
      'Tu objetivo: convertirte en una leyenda del running.',
      'Antes de empezar, vamos a conocerte.',
    ],
  },
  ATHLETE_REVEAL: {
    title: '📋 TU PERFIL',
    coachLines: [
      'Este es tu punto de partida.',
      'Tus genes determinan tu potencial máximo.',
      'Con trabajo duro, podés llegar lejos.',
    ],
  },
  TEST_CHOICE: {
    title: '🎯 TEST DE NIVEL',
    coachLines: [
      'Primero quiero ver tu nivel actual.',
      'Elegí una distancia para tu test:',
    ],
  },
  TRAINING_INTRO: {
    title: '🏋️ ENTRENAMIENTOS',
    coachLines: [
      'Bien. Ahora vamos a aprender a entrenar.',
      'Cada entrenamiento trabaja algo distinto:',
      '• Rodaje (Z2): resistencia aeróbica',
      '• Tempo (Z4): umbral de lactato',
      '• VO₂ (Z5): capacidad aeróbica máxima',
      '• Descanso: recuperación activa',
      'Empezá con un Rodaje para probar.',
    ],
  },
  FIRST_5K: {
    title: '🎯 PRIMER OBJETIVO',
    coachLines: [
      'Ya estás listo para tu primer desafío.',
      'Corré tu primer 5K oficial.',
      'Completalo y arranca tu carrera profesional.',
    ],
  },
};

export default function TutorialScreen({ onNavigate }: Props) {
  const { athlete, tutorialPhase, setTutorialPhase, finishRace } = useGameStore();
  const [testResult, setTestResult] = useState<{ time: string; distance: RaceDistance } | null>(null);
  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    fadeIn.setValue(0);
    slideUp.setValue(30);
    Animated.parallel([
      Animated.timing(fadeIn, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideUp, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start();
  }, [tutorialPhase]);

  if (!athlete) return null;

  const data = TUTORIAL_DATA[tutorialPhase];
  const club = athlete.clubId ? getClub(athlete.clubId) : null;

  const handleTest = (distance: RaceDistance) => {
    const result = testRace(athlete, distance);
    setTestResult({ time: result.time, distance });
    setTutorialPhase('TEST_RESULT');
  };

  const handleContinue = () => {
    switch (tutorialPhase) {
      case 'WELCOME':
        setTutorialPhase('ATHLETE_REVEAL');
        break;
      case 'ATHLETE_REVEAL':
        setTutorialPhase('TEST_CHOICE');
        break;
      case 'TEST_RESULT':
        setTutorialPhase('TRAINING_INTRO');
        break;
      case 'TRAINING_INTRO':
        setTutorialPhase('FIRST_5K');
        break;
      case 'FIRST_5K':
        onNavigate('Athlete');
        break;
      default:
        onNavigate('Athlete');
    }
  };

  const renderPhase = () => {
    switch (tutorialPhase) {
      case 'WELCOME':
        return (
          <>
            <Text style={styles.coachText}>{data.coachLines.map((l, i) => (
              <Text key={i}>{l}{'\n'}</Text>
            ))}</Text>
            <TouchableOpacity style={styles.btn} onPress={handleContinue}>
              <Text style={styles.btnText}>CONTINUAR</Text>
            </TouchableOpacity>
          </>
        );

      case 'ATHLETE_REVEAL':
        return (
          <>
            <View style={styles.statsCard}>
              <Text style={styles.atletaName}>{athlete.firstName} {athlete.lastName}</Text>
              <View style={styles.archBadge}>
                <Text style={styles.archIcon}>{ARCHETYPE_ICONS[athlete.archetype] ?? '🏃'}</Text>
                <Text style={styles.archText}>{ARCHETYPE_LABELS[athlete.archetype] ?? athlete.archetype}</Text>
              </View>
              {club && <Text style={styles.clubText}>🏛️ {club.name}</Text>}
              {club && <Text style={styles.clubText}>🌍 {club.countryId === athlete.countryId ? 'Local' : 'Extranjero'}</Text>}
            </View>

            <View style={styles.genCard}>
              <Text style={styles.genTitle}>🧬 Potencial Genético</Text>
              <View style={styles.genRow}>
                <Text style={styles.genLabel}>Velocidad</Text>
                <View style={styles.genBar}><View style={[styles.genFill, { width: `${athlete.geneticSpeed}%` }]} /></View>
                <Text style={styles.genVal}>{athlete.geneticSpeed}</Text>
              </View>
              <View style={styles.genRow}>
                <Text style={styles.genLabel}>Resistencia</Text>
                <View style={styles.genBar}><View style={[styles.genFill, { width: `${athlete.geneticEndurance}%` }]} /></View>
                <Text style={styles.genVal}>{athlete.geneticEndurance}</Text>
              </View>
              <View style={styles.genRow}>
                <Text style={styles.genLabel}>VO₂</Text>
                <View style={styles.genBar}><View style={[styles.genFill, { width: `${athlete.geneticVo2max}%` }]} /></View>
                <Text style={styles.genVal}>{athlete.geneticVo2max}</Text>
              </View>
            </View>

            <Text style={styles.coachText}>{data.coachLines.map((l, i) => (
              <Text key={i}>{l}{'\n'}</Text>
            ))}</Text>
            <TouchableOpacity style={styles.btn} onPress={handleContinue}>
              <Text style={styles.btnText}>A VER MI NIVEL</Text>
            </TouchableOpacity>
          </>
        );

      case 'TEST_CHOICE':
        return (
          <>
            <Text style={styles.coachText}>{data.coachLines[0]}{'\n'}{data.coachLines[1]}</Text>
            <View style={styles.testOptions}>
              <TouchableOpacity style={styles.testBtn} onPress={() => handleTest('1K')}>
                <Text style={styles.testBtnIcon}>🏃</Text>
                <Text style={styles.testBtnDist}>1.000m</Text>
                <Text style={styles.testBtnDesc}>Test de velocidad</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.testBtn} onPress={() => handleTest('3K')}>
                <Text style={styles.testBtnIcon}>🏃</Text>
                <Text style={styles.testBtnDist}>3.000m</Text>
                <Text style={styles.testBtnDesc}>Test de resistencia</Text>
              </TouchableOpacity>
            </View>
          </>
        );

      case 'TEST_RESULT':
        if (!testResult) return null;
        return (
          <>
            <Text style={styles.coachText}>Resultado de tu test de {testResult.distance}:</Text>
            <View style={styles.timeCard}>
              <Text style={styles.timeLabel}>TIEMPO</Text>
              <Text style={styles.timeValue}>{testResult.time}</Text>
            </View>
            <View style={styles.revealCard}>
              <Text style={styles.revealTitle}>📊 TUS ESTADÍSTICAS INICIALES</Text>
              <View style={styles.revealRow}>
                <Text style={styles.revealLabel}>Velocidad</Text>
                <Text style={styles.revealVal}>{athlete.speed}</Text>
              </View>
              <View style={styles.revealRow}>
                <Text style={styles.revealLabel}>Resistencia</Text>
                <Text style={styles.revealVal}>{athlete.endurance}</Text>
              </View>
              <View style={styles.revealRow}>
                <Text style={styles.revealLabel}>VO₂ Máx</Text>
                <Text style={styles.revealVal}>{athlete.vo2max}</Text>
              </View>
              <View style={styles.revealRow}>
                <Text style={styles.revealLabel}>Umbral</Text>
                <Text style={styles.revealVal}>{athlete.threshold}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.btn} onPress={handleContinue}>
              <Text style={styles.btnText}>APRENDER ENTRENAMIENTOS</Text>
            </TouchableOpacity>
          </>
        );

      case 'TRAINING_INTRO':
        return (
          <>
            <Text style={styles.coachText}>{data.coachLines.map((l, i) => (
              <Text key={i}>{l}{'\n'}</Text>
            ))}</Text>
            <View style={styles.trainCards}>
              <View style={[styles.trainCard, { borderLeftColor: '#6BCB77' }]}>
                <Text style={styles.trainZone}>Z2</Text>
                <View><Text style={styles.trainName}>Rodaje</Text><Text style={styles.trainDesc}>+Resistencia, baja fatiga</Text></View>
              </View>
              <View style={[styles.trainCard, { borderLeftColor: '#FFD93D' }]}>
                <Text style={styles.trainZone}>Z4</Text>
                <View><Text style={styles.trainName}>Tempo</Text><Text style={styles.trainDesc}>+Umbral, fatiga media</Text></View>
              </View>
              <View style={[styles.trainCard, { borderLeftColor: '#FF6B6B' }]}>
                <Text style={styles.trainZone}>Z5</Text>
                <View><Text style={styles.trainName}>VO₂</Text><Text style={styles.trainDesc}>+VO₂ máx, alta fatiga</Text></View>
              </View>
            </View>
            <Text style={styles.hint}>💡 En la pantalla de entrenamiento vas a poder elegir cada tipo.</Text>
            <TouchableOpacity style={styles.btn} onPress={() => onNavigate('Training')}>
              <Text style={styles.btnText}>IR A ENTRENAR</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.skipBtn} onPress={handleContinue}>
              <Text style={styles.skipBtnText}>Ya sé, pasemos al objetivo</Text>
            </TouchableOpacity>
          </>
        );

      case 'FIRST_5K':
        return (
          <>
            <Text style={styles.coachText}>{data.coachLines.map((l, i) => (
              <Text key={i}>{l}{'\n'}</Text>
            ))}</Text>
            <View style={styles.goalCard}>
              <Text style={styles.goalEmoji}>🎯</Text>
              <Text style={styles.goalText}>Primer 5K oficial</Text>
              <Text style={styles.goalSubtext}>Completalo para empezar tu carrera profesional</Text>
            </View>
            <View style={styles.weekPlan}>
              <Text style={styles.weekTitle}>📅 Plan sugerido</Text>
              <Text style={styles.weekItem}>Semana 1: Tutorial + test + rodajes</Text>
              <Text style={styles.weekItem}>Semana 2: Primer 3K</Text>
              <Text style={styles.weekItem}>Semana 3: Primer 5K 🎯</Text>
            </View>
            <TouchableOpacity style={styles.btn} onPress={() => onNavigate('Athlete')}>
              <Text style={styles.btnText}>IR AL PANEL</Text>
            </TouchableOpacity>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Animated.View style={[styles.phaseWrap, { opacity: fadeIn, transform: [{ translateY: slideUp }] }]}>
        {/* Coach avatar */}
        <View style={styles.coachHeader}>
          <Text style={styles.coachIcon}>🧑‍🏫</Text>
          <Text style={styles.coachName}>Entrenador</Text>
        </View>

        <Text style={styles.sectionTitle}>{data?.title ?? ''}</Text>

        {renderPhase()}
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 40 },
  phaseWrap: { alignItems: 'center' },
  coachHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, alignSelf: 'flex-start' },
  coachIcon: { fontSize: 36, marginRight: 10 },
  coachName: { color: colors.textSecondary, fontSize: 14, letterSpacing: 1 },
  sectionTitle: { fontSize: 24, fontWeight: '800', color: colors.text, textAlign: 'center', marginBottom: 16 },
  coachText: { color: colors.textSecondary, fontSize: 15, lineHeight: 24, marginBottom: 20, textAlign: 'center' },

  // Athlete reveal
  statsCard: { backgroundColor: colors.surface, padding: 20, borderRadius: 16, alignItems: 'center', marginBottom: 12, width: '100%' },
  atletaName: { fontSize: 22, fontWeight: '700', color: colors.text },
  archBadge: { flexDirection: 'row', alignItems: 'center', marginTop: 6, backgroundColor: colors.surfaceLight, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  archIcon: { fontSize: 16, marginRight: 6 },
  archText: { color: colors.primaryLight, fontSize: 13, fontWeight: '600' },
  clubText: { color: colors.textMuted, fontSize: 13, marginTop: 4 },
  genCard: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, marginBottom: 12, width: '100%' },
  genTitle: { color: colors.textSecondary, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 },
  genRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  genLabel: { color: colors.textMuted, fontSize: 12, width: 80 },
  genBar: { flex: 1, height: 6, backgroundColor: colors.surfaceLight, borderRadius: 3, marginHorizontal: 8 },
  genFill: { height: 6, borderRadius: 3, backgroundColor: colors.primaryLight },
  genVal: { color: colors.text, fontSize: 12, width: 30, textAlign: 'right' },

  // Test
  testOptions: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  testBtn: { flex: 1, backgroundColor: colors.surface, padding: 20, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  testBtnIcon: { fontSize: 32, marginBottom: 8 },
  testBtnDist: { color: colors.text, fontSize: 18, fontWeight: '700' },
  testBtnDesc: { color: colors.textMuted, fontSize: 11, marginTop: 4 },

  // Test result
  timeCard: { backgroundColor: colors.surface, padding: 24, borderRadius: 16, alignItems: 'center', marginBottom: 16, width: '100%' },
  timeLabel: { color: colors.textMuted, fontSize: 11, letterSpacing: 2 },
  timeValue: { color: colors.primaryLight, fontSize: 40, fontWeight: '900', marginTop: 4 },
  revealCard: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, marginBottom: 16, width: '100%' },
  revealTitle: { color: colors.textSecondary, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 },
  revealRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: colors.border },
  revealLabel: { color: colors.textMuted, fontSize: 14 },
  revealVal: { color: colors.text, fontSize: 14, fontWeight: '600' },

  // Training intro
  trainCards: { width: '100%', marginBottom: 16 },
  trainCard: { backgroundColor: colors.surface, padding: 14, borderRadius: 12, marginBottom: 8, flexDirection: 'row', alignItems: 'center', borderLeftWidth: 4 },
  trainZone: { color: colors.text, fontSize: 16, fontWeight: '800', width: 36 },
  trainName: { color: colors.text, fontSize: 15, fontWeight: '600' },
  trainDesc: { color: colors.textMuted, fontSize: 12, marginTop: 1 },
  hint: { color: colors.textMuted, fontSize: 12, textAlign: 'center', marginBottom: 16 },

  // First 5K goal
  goalCard: { backgroundColor: colors.surface, padding: 20, borderRadius: 16, alignItems: 'center', marginBottom: 16, width: '100%' },
  goalEmoji: { fontSize: 40, marginBottom: 8 },
  goalText: { color: colors.text, fontSize: 20, fontWeight: '700' },
  goalSubtext: { color: colors.textMuted, fontSize: 13, marginTop: 4 },
  weekPlan: { backgroundColor: colors.surfaceLight, padding: 14, borderRadius: 12, marginBottom: 16, width: '100%' },
  weekTitle: { color: colors.textSecondary, fontSize: 12, fontWeight: '700', marginBottom: 6 },
  weekItem: { color: colors.textMuted, fontSize: 13, marginBottom: 3 },

  // Buttons
  btn: { backgroundColor: colors.primary, paddingVertical: 16, paddingHorizontal: 32, borderRadius: 14, alignItems: 'center', width: '100%' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 1 },
  skipBtn: { paddingVertical: 12, alignItems: 'center', marginTop: 4 },
  skipBtnText: { color: colors.textMuted, fontSize: 13, textDecorationLine: 'underline' },
});
