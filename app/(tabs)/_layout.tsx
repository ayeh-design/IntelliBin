import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerBackVisible: false,
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="index" />

      <Stack.Screen name="bin-details" />

      <Stack.Screen name="tracking" />

      <Stack.Screen name="control" />

      <Stack.Screen name="logs" />
    </Stack>
  );
}