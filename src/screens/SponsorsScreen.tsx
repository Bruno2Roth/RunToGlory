import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { SPONSOR_TIERS, getAvailableSponsors } from '../domain/sponsor';
import { colors } from '../theme/colors';

interface Props { onNavigate: (screen: string) => void }

export default function SponsorsScreen({ onNavigate }: Props) {
  const { athlete, activeSponsor, signSponsor, cancelSponsor } = useGameStore();
  if (!athlete) return null;

  const available = getAvailableSponsors(athlete.prestige);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>🎯 SPONSORS</Text>

      <View style={styles.prestigeBar}>
        <Text style={styles.prestigeLabel}>Prestigio: {athlete.prestige}/100</Text>
        <View style={styles.prestigeBg}>
          <View style={[styles.prestigeFill, { width: `${athlete.prestige}%` }]} />
        </View>
      </View>

      {/* Current sponsor */}
      {activeSponsor && (
        <View style={styles.activeCard}>
          <Text style={styles.activeTitle}>SPONSOR ACTIVO</Text>
          <Text style={styles.activeName}>{activeSponsor.name}</Text>
          <Text style={styles.activePayment}>💰 ${activeSponsor.monthlyPayment}/mes</Text>
          <TouchableOpacity style={styles.cancelBtn} onPress={cancelSponsor}>
            <Text style={styles.cancelBtnText}>CANCELAR</Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.sectionTitle}>SPONSORS DISPONIBLES</Text>

      {SPONSOR_TIERS.map((sp) => {
        const unlocked = athlete.prestige >= sp.minPrestige;
        const isActive = activeSponsor?.tier === sp.tier;
        return (
          <View key={sp.tier} style={[styles.card, !unlocked && styles.cardLocked, isActive && styles.cardActive]}>
            <View style={styles.cardTop}>
              <Text style={[styles.cardName, !unlocked && { color: colors.textMuted }]}>{sp.name}</Text>
              {isActive && <Text style={styles.activeBadge}>ACTIVO</Text>}
            </View>
            <Text style={styles.cardPay}>💰 ${sp.monthlyPayment}/mes</Text>
            <Text style={styles.cardReq}>
              {unlocked ? '✅ Requisito cumplido' : `🔒 Requiere prestigio ${sp.minPrestige}`}
            </Text>
            {unlocked && !isActive && !activeSponsor && (
              <TouchableOpacity style={styles.signBtn} onPress={() => signSponsor(sp.tier)}>
                <Text style={styles.signBtnText}>FIRMAR</Text>
              </TouchableOpacity>
            )}
            {unlocked && !isActive && activeSponsor && (
              <TouchableOpacity style={styles.switchBtn} onPress={() => { cancelSponsor(); signSponsor(sp.tier); }}>
                <Text style={styles.switchBtnText}>CAMBIAR</Text>
              </TouchableOpacity>
            )}
          </View>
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
  title: { fontSize: 24, fontWeight: '800', color: colors.text, textAlign: 'center', marginBottom: 16 },
  prestigeBar: { marginBottom: 16 },
  prestigeLabel: { color: colors.textSecondary, fontSize: 12, marginBottom: 4 },
  prestigeBg: { height: 8, backgroundColor: colors.surfaceLight, borderRadius: 4 },
  prestigeFill: { height: 8, borderRadius: 4, backgroundColor: colors.gold },
  activeCard: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.primary, alignItems: 'center', marginBottom: 16 },
  activeTitle: { color: colors.primaryLight, fontSize: 11, fontWeight: '700', letterSpacing: 2 },
  activeName: { color: colors.text, fontSize: 20, fontWeight: '800', marginTop: 4 },
  activePayment: { color: colors.money, fontSize: 18, fontWeight: '700', marginTop: 8 },
  cancelBtn: { marginTop: 12, backgroundColor: '#6B2737', paddingHorizontal: 24, paddingVertical: 8, borderRadius: 8 },
  cancelBtnText: { color: '#FF6B6B', fontSize: 13, fontWeight: '700' },
  sectionTitle: { color: colors.textSecondary, fontSize: 12, fontWeight: '700', letterSpacing: 2, marginBottom: 8 },
  card: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.border, marginBottom: 8 },
  cardActive: { borderColor: colors.primary },
  cardLocked: { opacity: 0.5 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardName: { color: colors.text, fontSize: 16, fontWeight: '700' },
  activeBadge: { color: colors.primaryLight, fontSize: 11, fontWeight: '700' },
  cardPay: { color: colors.money, fontSize: 18, fontWeight: '700', marginTop: 4 },
  cardReq: { color: colors.textSecondary, fontSize: 12, marginTop: 4, marginBottom: 12 },
  signBtn: { backgroundColor: colors.primary, padding: 12, borderRadius: 8, alignItems: 'center' },
  signBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  switchBtn: { backgroundColor: '#FF8F00', padding: 12, borderRadius: 8, alignItems: 'center' },
  switchBtnText: { color: '#000', fontSize: 14, fontWeight: '700' },
  backBtn: { marginTop: 8, padding: 16, backgroundColor: colors.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  backBtnText: { color: colors.text, fontSize: 14, fontWeight: '700' },
});
