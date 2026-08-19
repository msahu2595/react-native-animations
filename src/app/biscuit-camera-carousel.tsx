import { GlassView, isGlassEffectAPIAvailable } from 'expo-glass-effect';
import { StatusBar } from 'expo-status-bar';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BiscuitCarousel } from '@/components/biscuit-carousel';

const EDGE_OPACITIES = [0.76, 0.46, 0.22, 0.06];

function ScrollEdge({ edge }: { edge: 'top' | 'bottom' }) {
  const supportsGlass = Platform.OS === 'ios' && isGlassEffectAPIAvailable();
  const opacities = edge === 'top' ? EDGE_OPACITIES : [...EDGE_OPACITIES].reverse();

  return (
    <View pointerEvents="none" style={[styles.scrollEdge, styles[edge]]}>
      {supportsGlass && (
        <GlassView
          colorScheme="dark"
          glassEffectStyle="clear"
          tintColor="#050505"
          style={StyleSheet.absoluteFill}
        />
      )}
      {opacities.map((opacity, index) => (
        <View
          key={`${edge}-${index}`}
          style={{ flex: 1, backgroundColor: `rgba(5, 5, 5, ${opacity})` }}
        />
      ))}
    </View>
  );
}

export default function BiscuitCameraCarouselScreen() {
  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <Animated.View entering={FadeInUp.duration(700)} style={styles.carouselWrap}>
          <BiscuitCarousel />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(130).duration(650)} style={styles.copyViewport}>
          <ScrollView
            contentContainerStyle={styles.copy}
            contentInsetAdjustmentBehavior="never"
            showsVerticalScrollIndicator={false}
            bounces
            alwaysBounceVertical>
            <Text selectable style={styles.eyebrow}>
              BISCUIT CAMERA
            </Text>
            <Text selectable style={styles.title}>
              Welcome to Biscuit Camera
            </Text>

            <Text selectable style={styles.paragraph}>
              This app is my love letter to color, light, and the small joys of everyday life. I
              made it for anyone who wants to play with mood and layout.
            </Text>

            <Text selectable style={styles.paragraph}>
              I hope this app inspires you to notice colors more, experiment with framing, and
              enjoy taking photos in a slower, more playful way.
            </Text>

            <Text selectable style={styles.paragraph}>
              This app is my love letter to color, light, and the small joys of everyday life. I
              made it for anyone who wants to play with mood and layout.
            </Text>

            <Text selectable style={styles.paragraph}>
              I hope this app inspires you to notice colors more, experiment with framing, and
              enjoy taking photos in a slower, more playful way.
            </Text>

            <Text selectable style={styles.paragraph}>
              This app is my love letter to color, light, and the small joys of everyday life. I
              made it for anyone who wants to play with mood and layout.
            </Text>

            <Text selectable style={styles.paragraph}>
              I hope this app inspires you to notice colors more, experiment with framing, and
              enjoy taking photos in a slower, more playful way.
            </Text>

            <Text selectable style={styles.privacy}>
              We don&apos;t collect any personal data.
            </Text>
          </ScrollView>
          <ScrollEdge edge="top" />
          <ScrollEdge edge="bottom" />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(260).duration(650)} style={styles.action}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Get started"
            onPress={() => {}}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
            <Text style={styles.buttonText}>Get started</Text>
          </Pressable>
          <Text style={styles.hint}>The filters keep rolling — swipe anytime</Text>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#050505',
  },
  safeArea: {
    flex: 1,
    paddingTop: 10,
    gap: 10,
  },
  carouselWrap: {
    flexShrink: 0,
    overflow: 'visible',
  },
  copyViewport: {
    flex: 1,
    width: '100%',
    maxWidth: 540,
    minHeight: 0,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  copy: {
    paddingHorizontal: 28,
    paddingTop: 34,
    paddingBottom: 42,
    gap: 22,
  },
  scrollEdge: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 34,
    zIndex: 2,
  },
  top: {
    top: 0,
  },
  bottom: {
    bottom: 0,
  },
  eyebrow: {
    color: '#8a857e',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2.4,
  },
  title: {
    color: '#f4f0e8',
    fontFamily: 'Georgia',
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  paragraph: {
    color: '#dfdbd3',
    fontFamily: 'Georgia',
    fontSize: 18,
    lineHeight: 27,
  },
  privacy: {
    color: '#77736d',
    fontFamily: 'Georgia',
    fontSize: 14,
    lineHeight: 20,
  },
  action: {
    flexShrink: 0,
    width: '100%',
    maxWidth: 540,
    alignSelf: 'center',
    paddingBottom: 2,
  },
  button: {
    height: 58,
    marginHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    borderCurve: 'continuous',
    backgroundColor: '#f2eee6',
  },
  buttonPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.985 }],
  },
  buttonText: {
    color: '#101010',
    fontSize: 16,
    fontWeight: '700',
  },
  hint: {
    paddingTop: 13,
    color: '#6f6b65',
    fontSize: 12,
    textAlign: 'center',
  },
});
