import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, Text } from 'react-native';

interface Props {
  size?: number;
  color?: string;
  showTrack?: boolean;
}

export default function RunningAnimation({ size = 48, showTrack = true }: Props) {
  const bounce = useRef(new Animated.Value(0)).current;
  const sway = useRef(new Animated.Value(0)).current;
  const track = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(bounce, { toValue: -8, duration: 250, useNativeDriver: true }),
          Animated.timing(sway, { toValue: 4, duration: 250, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(bounce, { toValue: 0, duration: 250, useNativeDriver: true }),
          Animated.timing(sway, { toValue: -4, duration: 250, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(bounce, { toValue: -6, duration: 200, useNativeDriver: true }),
          Animated.timing(sway, { toValue: 2, duration: 200, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(bounce, { toValue: 0, duration: 200, useNativeDriver: true }),
          Animated.timing(sway, { toValue: -2, duration: 200, useNativeDriver: true }),
        ]),
      ]),
    ).start();

    if (showTrack) {
      Animated.loop(
        Animated.timing(track, {
          toValue: -60,
          duration: 500,
          useNativeDriver: true,
        }),
      ).start();
    }
  }, []);

  return (
    <View style={[styles.wrap, { width: size * 2, height: size + 20 }]}>
      {showTrack && (
        <View style={styles.trackWrap}>
          <Animated.View style={[styles.trackLine, { transform: [{ translateX: track }] }]} />
        </View>
      )}
      <Animated.View
        style={[
          styles.runner,
          {
            width: size,
            height: size,
            transform: [
              { translateY: bounce },
              { translateX: sway },
            ],
          },
        ]}
      >
        <Text style={[styles.emoji, { fontSize: size * 0.7 }]}>🏃</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  trackWrap: {
    position: 'absolute',
    bottom: 4,
    width: '100%',
    height: 3,
    backgroundColor: '#1C2333',
    overflow: 'hidden',
  },
  trackLine: {
    position: 'absolute',
    top: 1,
    width: 30,
    height: 1,
    backgroundColor: '#4CAF50',
  },
  runner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    textAlign: 'center',
  },
});
