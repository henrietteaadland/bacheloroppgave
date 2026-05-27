// components/IntroScreen.tsx

import GradientBackground from "@/components/GradientBackground";
import { Colors } from "@/constants/theme";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

type Props = {
  onFinish: () => void;
};

export default function IntroScreen({ onFinish }: Props) {
  const infinityOpacity = useRef(new Animated.Value(1)).current;
  const infinityScale = useRef(new Animated.Value(1)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.sequence([
      Animated.delay(900),

      Animated.parallel([
        Animated.timing(infinityOpacity, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(infinityScale, {
          toValue: 0.45,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),

      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),

      Animated.delay(700),
    ]);

    animation.start();

    //  FAILSAFE – går videre uansett
    const fallback = setTimeout(() => {
      onFinish();
    }, 3800);

    return () => {
      clearTimeout(fallback);
      animation.stop();
    };
  }, []);

  return (
    <GradientBackground>
      <View style={styles.container}>
        <Animated.Text
          style={[
            styles.infinity,
            {
              opacity: infinityOpacity,
              transform: [{ scale: infinityScale }],
            },
          ]}
        >
          ∞
        </Animated.Text>

        <Animated.View style={{ opacity: textOpacity, alignItems: "center" }}>
          <Text style={styles.title}>R H Y A B</Text>
          <Text style={styles.subtitle}>Din Rehab-reise</Text>
        </Animated.View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  infinity: {
    position: "absolute",
    fontSize: 300,
    fontWeight: "500",
    color: Colors.white,
  },
  title: {
    fontSize: 34,
    letterSpacing: 6,
    fontWeight: "700",
    color: Colors.white,
  },
  subtitle: {
    fontSize: 16,
    marginTop: 12,
    color: Colors.white,
    opacity: 0.9,
  },
});
