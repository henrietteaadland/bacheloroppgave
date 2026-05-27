// app/_layout.tsx
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";

import { GestureHandlerRootView } from "react-native-gesture-handler";

import GradientBackground from "@/components/GradientBackground";
import IntroScreen from "@/components/IntroScreen";
import { HistoryProvider } from "@/store/HistoryContext";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const [showIntro, setShowIntro] = useState(true);

  if (showIntro) {
    return <IntroScreen onFinish={() => setShowIntro(false)} />;
  }

  return (
    <HistoryProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <GradientBackground>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
          </Stack>
          <StatusBar style="light" />
        </GradientBackground>
      </GestureHandlerRootView>
    </HistoryProvider>
  );
}
