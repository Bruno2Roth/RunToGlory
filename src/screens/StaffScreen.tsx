import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { STAFF_DEFS, type StaffType } from '../domain/staff';
import { colors } from '../theme/colors';

interface Props { onNavigate: (screen: string) => void }

export default function StaffScreen({ onNavigate }: Props) {
  const { athlete, hiredStaff, hireStaff, fireStaff } = useGameStore();
  const [msg, setMsg] = useState<string | null>(null);

  if (!athlete) return null;

  const staffTypes: StaffType[] = ['COACH', 'NUTRITIONIST', 'PHYSIO'];

  const handleHire = (type: StaffType) => {
    const ok = hireStaff(type);
    if (ok) setMsg(`${STAFF_DEFS[type].name} contratado`);
    else {
      if (hiredStaff.some(st => st.type === type)) setMsg('Ya tenés ese especialista');
      else if (athlete.money < STAFF_DEFS[type].hireCost) setMsg('No tenés suficiente dinero');
    }
    setTimeout(() => setMsg(null), 2000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>👥 STAFF</Text>

      {msg && (
        <View style={styles.msgBox}>
          <Text style={styles.msgText}>{msg}</Text>
        </View>
      )}

      <Text style={styles.balance}>💰 ${athlete.money}</Text>

      {staffTypes.map((type) => {
        const def = STAFF_DEFS[type];
        const hired = hiredStaff.find(st => st.type === type);
        return (
          <View key={type} style={[styles.card, hired && styles.cardHired]}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardName}>{def.name}</Text>
              {hired && <Text style={styles.hiredBadge}>✅ ACTIVO</Text>}
            </View>
            <Text style={styles.cardDesc}>{def.desc}</Text>
            <Text style={styles.cardEffect}>{def.effect}</Text>
            <View style={styles.costRow}>
              <Text style={styles.costText}>Contratación: ${def.hireCost}</Text>
              <Text style={styles.costText}>Mensual: ${def.monthlySalary}</Text>
            </View>
            {hired ? (
              <TouchableOpacity style={styles.fireBtn} onPress={() => { fireStaff(hired.id); setMsg(`${def.name} despedido`); setTimeout(() => setMsg(null), 2000); }}>
                <Text style={styles.fireBtnText}>DESPEDIR</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.hireBtn} onPress={() => handleHire(type)}>
                <Text style={styles.hireBtnText}>CONTRATAR</Text>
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
  title: { fontSize: 24, fontWeight: '800', color: colors.text, textAlign: 'center', marginBottom: 8 },
  msgBox: { backgroundColor: '#1B3D2B', padding: 10, borderRadius: 8, marginBottom: 8, alignItems: 'center' },
  msgText: { color: colors.primaryLight, fontSize: 13, fontWeight: '600' },
  balance: { color: colors.money, fontSize: 20, fontWeight: '700', textAlign: 'center', marginBottom: 16 },
  card: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.border, marginBottom: 10 },
  cardHired: { borderColor: colors.primary },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  cardName: { color: colors.text, fontSize: 18, fontWeight: '700' },
  hiredBadge: { color: colors.primaryLight, fontSize: 12, fontWeight: '700' },
  cardDesc: { color: colors.textSecondary, fontSize: 13, marginBottom: 4 },
  cardEffect: { color: colors.primaryLight, fontSize: 14, fontWeight: '600', marginBottom: 8 },
  costRow: { flexDirection: 'row', gap: 16, marginBottom: 12 },
  costText: { color: colors.textMuted, fontSize: 12 },
  hireBtn: { backgroundColor: colors.primary, padding: 12, borderRadius: 8, alignItems: 'center' },
  hireBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  fireBtn: { backgroundColor: '#6B2737', padding: 12, borderRadius: 8, alignItems: 'center' },
  fireBtnText: { color: '#FF6B6B', fontSize: 14, fontWeight: '700' },
  backBtn: { marginTop: 8, padding: 16, backgroundColor: colors.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  backBtnText: { color: colors.text, fontSize: 14, fontWeight: '700' },
});
