import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AnimationGalleryScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>REACT NATIVE</Text>
          <Text style={styles.title}>Animation Gallery</Text>
          <Text style={styles.subtitle}>Choose an animation to preview.</Text>
        </View>

        <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open Biscuit Camera carousel animation"
            onPress={() => router.navigate('/biscuit-camera-carousel')}
            style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
            <View style={styles.cardCopy}>
              <Text style={styles.cardTitle}>Biscuit Camera Carousel</Text>
              <Text style={styles.cardDescription}>
                Endless image filters with fixed controls and scroll-reveal copy.
              </Text>
            </View>
            <Text aria-hidden style={styles.arrow}>
              →
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open Runbuds hold to end run animation"
            onPress={() => router.navigate('/runbuds-hold-to-end-run')}
            style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
            <View style={styles.cardCopy}>
              <Text style={styles.cardTitle}>Runbuds Hold To End Run</Text>
              <Text style={styles.cardDescription}>
                Press-and-hold confirmation button with a radial fill, haptics, and a checkmark morph.
              </Text>
            </View>
            <Text aria-hidden style={styles.arrow}>
              →
            </Text>
          </Pressable>
        </ScrollView>
        <View style={[styles.footer, { bottom: Platform.OS === 'ios' ? 0 : insets.bottom }]}>
          <Text style={styles.footerText}>Made with ❤️</Text>
        </View>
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
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 36,
    paddingBottom: 24,
    gap: 8,
  },
  eyebrow: {
    color: '#9c968e',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2.2,
  },
  title: {
    color: '#f4f0e8',
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -1,
  },
  subtitle: {
    color: '#918c84',
    fontSize: 16,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 96,
  },
  footer: {
    position: 'absolute',
    right: 0,
    left: 0,
    alignItems: 'center',
    paddingVertical: 18,
    backgroundColor: '#050505',
  },
  footerText: {
    color: '#9c968e',
    fontSize: 13,
    fontWeight: '600',
  },
  card: {
    minHeight: 112,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#393632',
    borderRadius: 22,
    borderCurve: 'continuous',
    backgroundColor: '#171614',
    marginBottom: 16,
  },
  cardPressed: {
    opacity: 0.72,
    transform: [{ scale: 0.985 }],
  },
  cardCopy: {
    flex: 1,
    gap: 7,
  },
  cardTitle: {
    color: '#f4f0e8',
    fontSize: 18,
    fontWeight: '700',
  },
  cardDescription: {
    color: '#9c968e',
    fontSize: 14,
    lineHeight: 20,
  },
  arrow: {
    color: '#f4f0e8',
    fontSize: 24,
  },
});
