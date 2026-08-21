import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HoldToEndRunButton } from '@/components/hold-to-end-run-button';

const MAP_IMAGE =
  'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80';

function formatElapsed(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export default function RunbudsHoldToEndRunScreen() {
  const [phase, setPhase] = useState<'running' | 'ended'>('running');
  const [paused, setPaused] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (phase !== 'running' || paused) return;
    const id = setInterval(() => setElapsed((value) => value + 1), 1000);
    return () => clearInterval(id);
  }, [phase, paused]);

  const handleRunEnded = () => {
    setPhase('ended');
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <Image source={{ uri: MAP_IMAGE }} style={StyleSheet.absoluteFill} contentFit="cover" blurRadius={2} />
      <View style={[StyleSheet.absoluteFill, styles.scrim]} />

      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <Animated.View entering={FadeInDown.duration(500)} style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            hitSlop={12}
            style={({ pressed }) => [styles.iconButton, pressed && styles.iconButtonPressed]}>
            <Text style={styles.iconButtonText}>←</Text>
          </Pressable>
          <Text style={styles.wordmark}>RUNBUDS</Text>
          <View style={styles.livePill}>
            <View style={[styles.liveDot, paused && styles.liveDotPaused]} />
            <Text style={styles.liveText}>{paused ? 'PAUSED' : 'LIVE'}</Text>
          </View>
        </Animated.View>

        <View style={styles.statsBlock}>
          <Animated.Text entering={FadeInUp.delay(80).duration(600)} style={styles.timer}>
            {formatElapsed(elapsed)}
          </Animated.Text>
          <Animated.View entering={FadeInUp.delay(160).duration(600)} style={styles.statRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>4.82</Text>
              <Text style={styles.statLabel}>KM</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>5&apos;42&quot;</Text>
              <Text style={styles.statLabel}>PACE /KM</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>312</Text>
              <Text style={styles.statLabel}>KCAL</Text>
            </View>
          </Animated.View>
        </View>

        <Animated.View entering={FadeInUp.delay(220).duration(600)} style={styles.controlBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={paused ? 'Resume run' : 'Pause run'}
            onPress={() => setPaused((value) => !value)}
            style={({ pressed }) => [styles.pauseButton, pressed && styles.pauseButtonPressed]}>
            <Text style={styles.pauseButtonText}>{paused ? '▶' : '❚❚'}</Text>
          </Pressable>

          <HoldToEndRunButton onComplete={handleRunEnded} />

          <View style={styles.pauseButton} />
        </Animated.View>
      </SafeAreaView>

      {phase === 'ended' && (
        <Animated.View entering={FadeIn.duration(250)} style={[StyleSheet.absoluteFill, styles.overlay]}>
          <Animated.View entering={FadeInUp.delay(80).duration(450)} style={styles.summaryCard}>
            <Text style={styles.summaryEyebrow}>RUN ENDED</Text>
            <Text style={styles.summaryTime}>{formatElapsed(elapsed)}</Text>
            <View style={styles.summaryStatRow}>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatValue}>4.82 km</Text>
                <Text style={styles.summaryStatLabel}>Distance</Text>
              </View>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatValue}>5&apos;42&quot;/km</Text>
                <Text style={styles.summaryStatLabel}>Avg pace</Text>
              </View>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatValue}>312</Text>
                <Text style={styles.summaryStatLabel}>Calories</Text>
              </View>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Done"
              onPress={() => router.back()}
              style={({ pressed }) => [styles.doneButton, pressed && styles.doneButtonPressed]}>
              <Text style={styles.doneButtonText}>Done</Text>
            </Pressable>
          </Animated.View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#050505',
  },
  scrim: {
    backgroundColor: 'rgba(5, 5, 5, 0.72)',
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  iconButtonPressed: {
    opacity: 0.7,
  },
  iconButtonText: {
    color: '#f4f0e8',
    fontSize: 18,
    fontWeight: '600',
  },
  wordmark: {
    color: '#f4f0e8',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 3,
  },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ff5c3c',
  },
  liveDotPaused: {
    backgroundColor: '#9c968e',
  },
  liveText: {
    color: '#f4f0e8',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  statsBlock: {
    alignItems: 'center',
    gap: 20,
  },
  timer: {
    color: '#f4f0e8',
    fontSize: 64,
    fontWeight: '700',
    letterSpacing: -1,
    fontVariant: ['tabular-nums'],
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 22,
  },
  stat: {
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    color: '#f4f0e8',
    fontSize: 20,
    fontWeight: '700',
  },
  statLabel: {
    color: '#9c968e',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  controlBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 36,
    paddingBottom: 12,
  },
  pauseButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  pauseButtonPressed: {
    opacity: 0.7,
  },
  pauseButtonText: {
    color: '#f4f0e8',
    fontSize: 16,
  },
  overlay: {
    backgroundColor: 'rgba(5, 5, 5, 0.86)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  summaryCard: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 26,
    borderCurve: 'continuous',
    backgroundColor: '#141312',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#3a332f',
    padding: 28,
    alignItems: 'center',
    gap: 18,
  },
  summaryEyebrow: {
    color: '#ff5c3c',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
  },
  summaryTime: {
    color: '#f4f0e8',
    fontSize: 44,
    fontWeight: '700',
    letterSpacing: -1,
    fontVariant: ['tabular-nums'],
  },
  summaryStatRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  summaryStat: {
    alignItems: 'center',
    gap: 4,
  },
  summaryStatValue: {
    color: '#f4f0e8',
    fontSize: 16,
    fontWeight: '700',
  },
  summaryStatLabel: {
    color: '#9c968e',
    fontSize: 11,
    fontWeight: '600',
  },
  doneButton: {
    width: '100%',
    height: 52,
    marginTop: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    borderCurve: 'continuous',
    backgroundColor: '#f2eee6',
  },
  doneButtonPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.985 }],
  },
  doneButtonText: {
    color: '#101010',
    fontSize: 16,
    fontWeight: '700',
  },
});
