import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { colors } from '../theme/colors';

interface Props {
  onNavigate: (screen: string) => void;
}

export default function HomeScreen({ onNavigate }: Props) {
  const { newGame, athlete } = useGameStore();
  const [loading, setLoading] = useState(false);

  const handleNewGame = () => {
    setLoading(true);
    setTimeout(() => {
      newGame();
      setLoading(false);
      onNavigate('Tutorial');
    }, 300);
  };

  const hasSave = athlete !== null;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>RUN TO GLORY</Text>
        <Text style={styles.tagline}>Construí tu leyenda</Text>
      </View>

      {/* Menu cards */}
      <View style={styles.menu}>
        <TouchableOpacity style={styles.menuCard} onPress={handleNewGame} disabled={loading} activeOpacity={0.7}>
          <View style={styles.menuIconWrap}>
            <Text style={styles.menuIcon}>🏃</Text>
          </View>
          <View style={styles.menuTextWrap}>
            <Text style={styles.menuTitle}>NUEVA PARTIDA</Text>
            <Text style={styles.menuDesc}>Empezar desde cero</Text>
          </View>
          {loading && <ActivityIndicator color={colors.primaryLight} style={styles.menuLoading} />}
        </TouchableOpacity>

        {hasSave && (
          <TouchableOpacity style={styles.menuCard} onPress={() => onNavigate('Athlete')} activeOpacity={0.7}>
            <View style={styles.menuIconWrap}>
              <Text style={styles.menuIcon}>▶️</Text>
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>CONTINUAR</Text>
              <Text style={styles.menuDesc}>Seguí tu carrera</Text>
            </View>
          </TouchableOpacity>
        )}

        <View style={styles.menuCardDisabled}>
          <View style={styles.menuIconWrap}>
            <Text style={styles.menuIcon}>🏆</Text>
          </View>
          <View style={styles.menuTextWrap}>
            <Text style={styles.menuTitle}>CLASIFICACIONES</Text>
            <Text style={styles.menuDesc}>Próximamente</Text>
          </View>
        </View>

        <View style={styles.menuCardDisabled}>
          <View style={styles.menuIconWrap}>
            <Text style={styles.menuIcon}>⚙️</Text>
          </View>
          <View style={styles.menuTextWrap}>
            <Text style={styles.menuTitle}>OPCIONES</Text>
            <Text style={styles.menuDesc}>Próximamente</Text>
          </View>
        </View>
      </View>

      {/* Bottom info */}
      <View style={styles.bottomInfo}>
        <View style={styles.statBadge}>
          <Text style={styles.statBadgeText}>🌍 20 países</Text>
        </View>
        <View style={styles.statBadge}>
          <Text style={styles.statBadgeText}>🏆 7 Majors</Text>
        </View>
        <View style={styles.statBadge}>
          <Text style={styles.statBadgeText}>⚡ 6 arquetipos</Text>
        </View>
      </View>

      <Text style={styles.version}>v0.2.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logo: {
    fontSize: 36,
    fontWeight: '900',
    color: colors.primaryLight,
    letterSpacing: 4,
  },
  tagline: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 6,
    letterSpacing: 2,
  },
  menu: {
    gap: 10,
    marginBottom: 28,
  },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  menuCardDisabled: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceLight,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    opacity: 0.4,
  },
  menuIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuIcon: {
    fontSize: 22,
  },
  menuTextWrap: {
    flex: 1,
  },
  menuTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  menuDesc: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  menuLoading: {
    marginLeft: 8,
  },
  bottomInfo: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  statBadge: {
    backgroundColor: colors.surfaceLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statBadgeText: {
    color: colors.textMuted,
    fontSize: 12,
  },
  version: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 20,
  },
});
