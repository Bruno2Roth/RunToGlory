import { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions, Image } from 'react-native';
import { colors } from '../theme/colors';

const { width, height } = Dimensions.get('window');

interface Props {
  onEnter: () => void;
}

export default function LandingScreen({ onEnter }: Props) {
  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(50)).current;
  const runnerBounce = useRef(new Animated.Value(0)).current;
  const btnPulse = useRef(new Animated.Value(1)).current;
  const roadAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeIn, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(slideUp, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(runnerBounce, { toValue: -12, duration: 400, useNativeDriver: true }),
        Animated.timing(runnerBounce, { toValue: 0, duration: 400, useNativeDriver: true }),
      ]),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(btnPulse, { toValue: 1.06, duration: 800, useNativeDriver: true }),
        Animated.timing(btnPulse, { toValue: 1, duration: 800, useNativeDriver: true }),
      ]),
    ).start();

    Animated.loop(
      Animated.timing(roadAnim, {
        toValue: -width,
        duration: 2000,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Road lines */}
      <View style={styles.road}>
        <Animated.View style={[styles.roadLine, { transform: [{ translateX: roadAnim }] }]} />
      </View>

      {/* Logo */}
      <Animated.View style={[styles.logoWrap, { opacity: fadeIn, transform: [{ translateY: slideUp }] }]}>
        <Image source={require('../../Logo.png')} style={styles.logo} resizeMode="contain" />
      </Animated.View>

      {/* Runner */}
      <Animated.View style={[styles.runnerWrap, { transform: [{ translateY: runnerBounce }] }]}>
        <Text style={styles.runner}>🏃</Text>
      </Animated.View>

      {/* Subtitle */}
      <Animated.Text style={[styles.subtitle, { opacity: fadeIn }]}>
        Construí tu leyenda
      </Animated.Text>

      {/* Stats */}
      <Animated.View style={[styles.statsRow, { opacity: fadeIn }]}>
        <View style={styles.statItem}>
          <Text style={styles.statNum}>20</Text>
          <Text style={styles.statLabel}>Países</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNum}>7</Text>
          <Text style={styles.statLabel}>Majors</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNum}>6</Text>
          <Text style={styles.statLabel}>Arquetipos</Text>
        </View>
      </Animated.View>

      {/* Play button */}
      <Animated.View style={{ transform: [{ scale: btnPulse }] }}>
        <TouchableOpacity style={styles.playBtn} onPress={onEnter} activeOpacity={0.8}>
          <Text style={styles.playBtnText}>JUGAR</Text>
        </TouchableOpacity>
      </Animated.View>

      <Text style={styles.version}>v0.2.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  road: {
    position: 'absolute',
    bottom: height * 0.15,
    width: '100%',
    height: 4,
    backgroundColor: colors.surfaceLight,
    overflow: 'hidden',
  },
  roadLine: {
    position: 'absolute',
    top: 1,
    width: 60,
    height: 2,
    backgroundColor: colors.primaryLight,
  },
  logoWrap: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: width * 0.75,
    height: 120,
  },
  runnerWrap: {
    marginBottom: 16,
  },
  runner: {
    fontSize: 56,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    letterSpacing: 3,
    marginBottom: 32,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  statNum: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.accent,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textMuted,
    letterSpacing: 1,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.border,
  },
  playBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 60,
    paddingVertical: 18,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.primaryLight,
  },
  playBtnText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 3,
  },
  version: {
    position: 'absolute',
    bottom: 30,
    color: colors.textMuted,
    fontSize: 12,
  },
});
