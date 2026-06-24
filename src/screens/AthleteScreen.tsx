import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { colors } from '../theme/colors';
import { COUNTRIES } from '../domain/country';
import { getAgeCategory } from '../domain/athlete';
import { getClub } from '../domain/club';

interface Props { onNavigate: (screen: string) => void }

export default function AthleteScreen({ onNavigate }: Props) {
  const { athlete, advanceDay, currentDay, currentMonth, currentYear, totalDaysPlayed, nextRaceDays, news } = useGameStore();

  if (!athlete) return null;

  const country = COUNTRIES.find(c => c.id === athlete.countryId);
  const ageCat = getAgeCategory(athlete.age);
  const club = getClub(athlete.clubId);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.name}>{athlete.firstName} {athlete.lastName}</Text>
        <Text style={styles.detail}>{country?.name ?? '?'} · {athlete.age} años · {ageCat}</Text>
        <View style={styles.badgeRow}>
          <View style={styles.geneticBadge}>
            <Text style={styles.geneticText}>🧬 {athlete.archetype}</Text>
          </View>
          <View style={styles.clubBadge}>
            <Text style={styles.clubText}>🏛️ {club?.name ?? 'Sin club'}</Text>
          </View>
        </View>
      </View>

      {/* Stats row */}
      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={styles.cardIcon}>📅</Text>
          <Text style={styles.cardVal}>{currentDay}/{currentMonth}/{currentYear}</Text>
          <Text style={styles.cardSub}>Día {totalDaysPlayed}</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardIcon}>💰</Text>
          <Text style={[styles.cardVal, { color: colors.money }]}>${athlete.money}</Text>
          <Text style={styles.cardSub}>Dinero</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardIcon}>🏆</Text>
          <Text style={styles.cardVal}>#{athlete.nationalRank}</Text>
          <Text style={styles.cardSub}>Ranking</Text>
        </View>
      </View>

      {/* Fatigue & Form */}
      <View style={styles.row}>
        <View style={[styles.stateCard, { flex: 1, marginRight: 4 }]}>
          <Text style={styles.stateLabel}>Fatiga</Text>
          <View style={styles.barBg}>
            <View style={[styles.barFill, { width: `${athlete.fatigue}%`, backgroundColor: athlete.fatigue > 60 ? '#FF6B6B' : athlete.fatigue > 30 ? '#FFD93D' : '#6BCB77' }]} />
          </View>
          <Text style={styles.stateVal}>{Math.round(athlete.fatigue)}%</Text>
        </View>
        <View style={[styles.stateCard, { flex: 1, marginLeft: 4 }]}>
          <Text style={styles.stateLabel}>Forma</Text>
          <View style={styles.barBg}>
            <View style={[styles.barFill, { width: `${athlete.form}%`, backgroundColor: athlete.form > 60 ? '#6BCB77' : athlete.form > 30 ? '#FFD93D' : '#FF6B6B' }]} />
          </View>
          <Text style={styles.stateVal}>{Math.round(athlete.form)}%</Text>
        </View>
      </View>

      {/* Injury alert */}
      {athlete.currentInjury && (
        <View style={styles.injuryCard}>
          <Text style={styles.injuryEmoji}>🩹</Text>
          <Text style={styles.injuryName}>{athlete.currentInjury.name}</Text>
          <Text style={styles.injuryDays}>{athlete.currentInjury.daysRemaining} días restantes</Text>
          <TouchableOpacity style={styles.treatBtn} onPress={() => onNavigate('Staff')}>
            <Text style={styles.treatBtnText}>TRATAR</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Distance experience */}
      <View style={styles.distExpCard}>
        <Text style={styles.distExpTitle}>📊 EXPERIENCIA POR DISTANCIA</Text>
        <View style={styles.distExpRow}>
          {(['1K', '3K', '5K', '10K', '15K', '21K', 'MARATHON'] as const).map((d) => (
            <View key={d} style={styles.distExpItem}>
              <Text style={styles.distExpDist}>{d === 'MARATHON' ? '42K' : d}</Text>
              <Text style={[styles.distExpVal, { color: (athlete.distanceExp?.[d] ?? 0) > 0 ? colors.primaryLight : colors.textMuted }]}>
                {athlete.distanceExp?.[d] ?? 0}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Next race */}
      <View style={styles.nextRaceCard}>
        <Text style={styles.nextRaceTitle}>🏁 PRÓXIMA CARRERA</Text>
        <Text style={styles.nextRaceName}>Carrera Local</Text>
        <Text style={styles.nextRaceCountdown}>
          {nextRaceDays > 0 ? `En ${nextRaceDays} días` : '¡Hoy!'}
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => onNavigate('Training')}>
            <Text style={styles.actionBtnIcon}>🏋️</Text>
            <Text style={styles.actionBtnText}>Entrenar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={() => onNavigate('Club')}>
            <Text style={styles.actionBtnIcon}>🏛️</Text>
            <Text style={styles.actionBtnText}>Club</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => onNavigate('Staff')}>
            <Text style={styles.actionBtnIcon}>👥</Text>
            <Text style={styles.actionBtnText}>Staff</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={() => onNavigate('Sponsors')}>
            <Text style={styles.actionBtnIcon}>🎯</Text>
            <Text style={styles.actionBtnText}>Sponsors</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => onNavigate('Calendar')}>
            <Text style={styles.actionBtnIcon}>📋</Text>
            <Text style={styles.actionBtnText}>Calendario</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={() => onNavigate('Ranking')}>
            <Text style={styles.actionBtnIcon}>🏆</Text>
            <Text style={styles.actionBtnText}>Ranking Nac</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => onNavigate('WorldRanking')}>
            <Text style={styles.actionBtnIcon}>🌍</Text>
            <Text style={styles.actionBtnText}>Ranking Mundial</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, nextRaceDays > 0 && { opacity: 0.4 }]}
            onPress={() => { if (nextRaceDays <= 0) onNavigate('Race'); }}
            disabled={nextRaceDays > 0}
          >
            <Text style={styles.actionBtnIcon}>🏁</Text>
            <Text style={styles.actionBtnText}>Carrera</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => onNavigate('Profile')}>
            <Text style={styles.actionBtnIcon}>👤</Text>
            <Text style={styles.actionBtnText}>Perfil</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { opacity: 0 }]} disabled>
            <Text style={styles.actionBtnIcon}></Text>
            <Text style={styles.actionBtnText}></Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.advanceBtn} onPress={() => { advanceDay(); }}>
          <Text style={styles.advanceBtnText}>⏭ AVANZAR DÍA</Text>
        </TouchableOpacity>
      </View>

      {/* News feed */}
      {news.length > 0 && (
        <View style={styles.newsSection}>
          <Text style={styles.newsTitle}>📰 NOTICIAS</Text>
          {news.slice(0, 5).map((item) => (
            <View key={item.id} style={styles.newsItem}>
              <Text style={styles.newsDate}>{item.day}/{item.month}</Text>
              <Text style={styles.newsText}>{item.text}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1117' },
  content: { padding: 16, paddingBottom: 40 },
  header: { alignItems: 'center', marginBottom: 16 },
  name: { fontSize: 26, fontWeight: '800', color: '#FFFFFF' },
  detail: { color: '#8B949E', fontSize: 14, marginTop: 4 },
  badgeRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  geneticBadge: { backgroundColor: '#161B22', paddingHorizontal: 16, paddingVertical: 4, borderRadius: 16, borderWidth: 1, borderColor: '#2E7D32' },
  geneticText: { color: '#4CAF50', fontSize: 12, fontWeight: '600' },
  clubBadge: { backgroundColor: '#161B22', paddingHorizontal: 16, paddingVertical: 4, borderRadius: 16, borderWidth: 1, borderColor: '#30363D' },
  clubText: { color: '#8B949E', fontSize: 12, fontWeight: '600' },
  row: { flexDirection: 'row', marginBottom: 8 },
  card: { flex: 1, backgroundColor: '#161B22', padding: 10, borderRadius: 10, alignItems: 'center', marginHorizontal: 3 },
  cardIcon: { fontSize: 16 },
  cardVal: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', marginTop: 2 },
  cardSub: { color: '#8B949E', fontSize: 10, marginTop: 1 },
  stateCard: { backgroundColor: '#161B22', padding: 12, borderRadius: 10 },
  stateLabel: { color: '#8B949E', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 },
  barBg: { height: 6, backgroundColor: '#1C2333', borderRadius: 3, marginVertical: 6 },
  barFill: { height: 6, borderRadius: 3 },
  stateVal: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  injuryCard: { backgroundColor: '#3D1A1A', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#FF6B6B', alignItems: 'center', marginBottom: 12 },
  injuryEmoji: { fontSize: 20 },
  injuryName: { color: '#FF6B6B', fontSize: 15, fontWeight: '700', marginTop: 4 },
  injuryDays: { color: '#FFB3B3', fontSize: 13, marginTop: 2 },
  treatBtn: { marginTop: 8, backgroundColor: '#FF6B6B', paddingHorizontal: 20, paddingVertical: 6, borderRadius: 8 },
  treatBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  nextRaceCard: { backgroundColor: '#161B22', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#2E7D32', alignItems: 'center', marginBottom: 16 },
  nextRaceTitle: { color: '#4CAF50', fontSize: 11, fontWeight: '700', letterSpacing: 2 },
  nextRaceName: { color: '#FFFFFF', fontSize: 18, fontWeight: '700', marginTop: 4 },
  nextRaceCountdown: { color: '#FFD700', fontSize: 14, fontWeight: '600', marginTop: 4 },
  distExpCard: { backgroundColor: '#161B22', padding: 12, borderRadius: 12, marginBottom: 12 },
  distExpTitle: { color: '#8B949E', fontSize: 11, fontWeight: '700', letterSpacing: 1, marginBottom: 8 },
  distExpRow: { flexDirection: 'row', justifyContent: 'space-around' },
  distExpItem: { alignItems: 'center' },
  distExpDist: { color: '#8B949E', fontSize: 10, fontWeight: '600' },
  distExpVal: { fontSize: 18, fontWeight: '700', marginTop: 2 },
  actions: { gap: 8, marginTop: 8 },
  actionRow: { flexDirection: 'row', gap: 8 },
  actionBtn: { flex: 1, backgroundColor: '#161B22', padding: 14, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: '#30363D' },
  actionBtnIcon: { fontSize: 20 },
  actionBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600', marginTop: 4 },
  advanceBtn: { backgroundColor: '#2E7D32', padding: 16, borderRadius: 10, alignItems: 'center' },
  advanceBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800', letterSpacing: 1 },
  newsSection: { marginTop: 16 },
  newsTitle: { color: '#8B949E', fontSize: 12, fontWeight: '700', letterSpacing: 2, marginBottom: 8 },
  newsItem: { flexDirection: 'row', backgroundColor: '#161B22', padding: 10, borderRadius: 8, marginBottom: 4 },
  newsDate: { color: '#484F58', fontSize: 11, marginRight: 8, width: 30 },
  newsText: { flex: 1, color: '#C9D1D9', fontSize: 12, lineHeight: 16 },
});
