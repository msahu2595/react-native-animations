import { Stack } from 'expo-router/stack';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#050505' } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="biscuit-camera-carousel" />
    </Stack>
  );
}
