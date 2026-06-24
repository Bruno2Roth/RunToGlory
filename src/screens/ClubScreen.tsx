import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { getClub } from '../domain/club';
import { colors } from '../theme/colors';

interface Props { onNavigate: (screen: string) => void }

export default function ClubScreen({ onNavigate }: Props) {
  const { athlete, clubOffers, changeClub, rejectClubOffer } = useGameStore();
  if (!athlete) return null;

  const club = getClub(athlete.clubId);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>🏛️ CLUB</Text>

      {/* Current club */}
      <View style={styles.card}>
        <Text style={styles.clubName}>{club?.name ?? 'Sin club'}</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Prestigio</Text>
            <Text style={styles.statVal}>{club?.prestige ?? 0}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Instalaciones</Text>
            <Text style={styles.statVal}>{club?.facilities ?? 0}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Entrenador</Text>
            <Text style={styles.statVal}>{club?.coachLevel ?? 0}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Presupuesto</Text>
            <Text style={styles.statVal}>${club?.budget ?? 0}</Text>
          </View>
        </View>
        <View style={styles.salaryRow}>
          <Text style={styles.salaryLabel}>Salario mensual</Text>
          <Text style={styles.salaryVal}>${athlete.clubSalary}/mes</Text>
        </View>
        <Text style={styles.effectText}>💪 Entrenamientos: +{club ? Math.round((0.5 + club.facilities / 100) * 100 - 100) : 0}% efectividad</Text>
      </View>

      {/* Offers */}
      {clubOffers.length > 0 && (
        <View style={styles.offersSection}>
          <Text style={styles.sectionTitle}>📨 OFERTAS</Text>
          {clubOffers.map((offer, i) => {
            const offerClub = getClub(offer.clubId);
            return (
              <View key={i} style={styles.offerCard}>
                <Text style={styles.offerName}>{offerClub?.name}</Text>
                <View style={styles.offerStats}>
                  <Text style={styles.offerStat}>Prestigio: {offerClub?.prestige}</Text>
                  <Text style={styles.offerStat}>Instalaciones: {offerClub?.facilities}</Text>
                </View>
                <Text style={styles.offerSalary}>💰 ${offer.salary}/mes</Text>
                <Text style={styles.offerExpiry}>Vence en {offer.daysUntilExpiry} días</Text>
                <View style={styles.offerBtns}>
                  <TouchableOpacity style={styles.acceptBtn} onPress={() => changeClub(offer.clubId)}>
                    <Text style={styles.btnText}>ACEPTAR</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.rejectBtn} onPress={rejectClubOffer}>
                    <Text style={styles.btnText}>RECHAZAR</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>
      )}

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
  card: { backgroundColor: colors.surface, padding: 20, borderRadius: 16, borderWidth: 1, borderColor: colors.border, marginBottom: 16 },
  clubName: { fontSize: 22, fontWeight: '800', color: colors.text, textAlign: 'center', marginBottom: 16 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  statBox: { width: '47%', backgroundColor: colors.surfaceLight, padding: 12, borderRadius: 10, alignItems: 'center' },
  statLabel: { color: colors.textSecondary, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 },
  statVal: { color: colors.text, fontSize: 20, fontWeight: '700', marginTop: 4 },
  salaryRow: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: colors.surfaceLight, padding: 12, borderRadius: 10, marginBottom: 8 },
  salaryLabel: { color: colors.textSecondary, fontSize: 13 },
  salaryVal: { color: colors.money, fontSize: 16, fontWeight: '700' },
  effectText: { color: colors.primaryLight, fontSize: 12, textAlign: 'center' },
  offersSection: { marginBottom: 16 },
  sectionTitle: { color: colors.textSecondary, fontSize: 12, fontWeight: '700', letterSpacing: 2, marginBottom: 8 },
  offerCard: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#2E7D32', marginBottom: 8 },
  offerName: { fontSize: 18, fontWeight: '700', color: colors.text },
  offerStats: { flexDirection: 'row', gap: 12, marginTop: 8 },
  offerStat: { color: colors.textSecondary, fontSize: 13 },
  offerSalary: { color: colors.money, fontSize: 18, fontWeight: '700', marginTop: 8 },
  offerExpiry: { color: colors.warning, fontSize: 12, marginTop: 2 },
  offerBtns: { flexDirection: 'row', gap: 8, marginTop: 12 },
  acceptBtn: { flex: 1, backgroundColor: colors.primary, padding: 12, borderRadius: 8, alignItems: 'center' },
  rejectBtn: { flex: 1, backgroundColor: '#6B2737', padding: 12, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  backBtn: { padding: 16, backgroundColor: colors.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  backBtnText: { color: colors.text, fontSize: 14, fontWeight: '700' },
});
