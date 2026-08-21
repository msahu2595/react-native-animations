import * as Haptics from 'expo-haptics';
import { useCallback, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  cancelAnimation,
  interpolate,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { Circle, Path, Svg } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const SIZE = 92;
const STROKE_WIDTH = 4;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const ACCENT = '#ff5c3c';

type HoldToEndRunButtonProps = {
  holdDurationMs?: number;
  onComplete: () => void;
};

export function HoldToEndRunButton({ holdDurationMs = 1200, onComplete }: HoldToEndRunButtonProps) {
  const [isHolding, setIsHolding] = useState(false);

  const progress = useSharedValue(0);
  const pressScale = useSharedValue(1);
  const completed = useSharedValue(0);
  const pulse = useSharedValue(0);

  const fireHoldHaptic = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, []);

  const fireCompleteHaptic = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  // Reanimated shared values are intentionally mutable refs (like useRef), but the React
  // Compiler's immutability check doesn't recognize that pattern and flags every `.value =`
  // assignment inside this callback as an error.
  /* eslint-disable react-hooks/immutability */
  const longPress = useMemo(
    () =>
      Gesture.LongPress()
        .minDuration(holdDurationMs)
        .maxDistance(48)
        .onBegin(() => {
          if (completed.value === 1) return;
          scheduleOnRN(setIsHolding, true);
          scheduleOnRN(fireHoldHaptic);
          pressScale.value = withTiming(0.94, { duration: 160 });
          progress.value = withTiming(1, { duration: holdDurationMs, easing: Easing.linear });
        })
        .onStart(() => {
          completed.value = withTiming(1, { duration: 220 });
          pulse.value = 0;
          pulse.value = withTiming(1, { duration: 520, easing: Easing.out(Easing.quad) });
          scheduleOnRN(fireCompleteHaptic);
          scheduleOnRN(onComplete);
        })
        .onFinalize((_event, success) => {
          scheduleOnRN(setIsHolding, false);
          pressScale.value = withTiming(1, { duration: 220 });
          if (!success) {
            cancelAnimation(progress);
            progress.value = withTiming(0, { duration: 280 });
          }
        }),
    [holdDurationMs, onComplete, fireHoldHaptic, fireCompleteHaptic, completed, progress, pressScale, pulse],
  );
  /* eslint-enable react-hooks/immutability */

  const ringAnimatedProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * (1 - progress.value),
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressScale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(pulse.value, [0, 1], [0.55, 0]),
    transform: [{ scale: interpolate(pulse.value, [0, 1], [1, 1.7]) }],
  }));

  const iconStopStyle = useAnimatedStyle(() => ({
    opacity: 1 - completed.value,
    transform: [{ scale: interpolate(completed.value, [0, 1], [1, 0.4]) }],
  }));

  const iconCheckStyle = useAnimatedStyle(() => ({
    opacity: completed.value,
    transform: [{ scale: interpolate(completed.value, [0, 1], [0.4, 1]) }],
  }));

  return (
    <View style={styles.wrapper}>
      <GestureDetector gesture={longPress}>
        <Animated.View
          accessibilityRole="button"
          accessibilityLabel="Hold to end run"
          accessibilityHint="Press and hold to end your run"
          style={[styles.buttonWrap, buttonAnimatedStyle]}>
          <Animated.View pointerEvents="none" style={[styles.glow, glowStyle]} />
          <View style={styles.buttonBase}>
            <Svg width={SIZE} height={SIZE} style={styles.ring}>
              <Circle
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                stroke="rgba(255,255,255,0.14)"
                strokeWidth={STROKE_WIDTH}
                fill="none"
              />
              <AnimatedCircle
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                stroke={ACCENT}
                strokeWidth={STROKE_WIDTH}
                strokeLinecap="round"
                fill="none"
                strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
                animatedProps={ringAnimatedProps}
              />
            </Svg>
            <View style={[StyleSheet.absoluteFill, styles.iconLayer]} pointerEvents="none">
              <Animated.View style={[styles.iconStop, iconStopStyle]} />
              <Animated.View style={[styles.iconCheck, iconCheckStyle]}>
                <Svg width={26} height={26} viewBox="0 0 24 24">
                  <Path
                    d="M5 12.5l4.5 4.5L19 7.5"
                    stroke={ACCENT}
                    strokeWidth={2.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </Svg>
              </Animated.View>
            </View>
          </View>
        </Animated.View>
      </GestureDetector>
      <Text style={styles.label}>{isHolding ? 'Keep holding…' : 'Hold to End Run'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: 14,
  },
  buttonWrap: {
    width: SIZE + 36,
    height: SIZE + 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    borderWidth: 2,
    borderColor: ACCENT,
  },
  buttonBase: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    borderCurve: 'continuous',
    backgroundColor: '#141312',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#3a332f',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    transform: [{ rotate: '-90deg' }],
  },
  iconLayer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStop: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 5,
    borderCurve: 'continuous',
    backgroundColor: ACCENT,
  },
  iconCheck: {
    position: 'absolute',
  },
  label: {
    color: '#9c968e',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
