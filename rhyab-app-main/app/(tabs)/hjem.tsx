// app/(tabs)/hjem.tsx
import { Colors } from "@/constants/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useFocusEffect } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import ProgressCircle from "../../components/ProgressCircle";

type RehabStats = { completedSessions: number; totalSessions: number };

const HOME_MESSAGES = [
  "Veldig bra jobbet i dag!",
  "Du er på god vei!",
  "Sterk innsats - fortsett sånn!",
  "Små steg hver dag gir stor fremgang!",
];

export default function HomeScreen() {
  const router = useRouter();
  const tabBarHeight = useBottomTabBarHeight();
  const stats: RehabStats = { completedSessions: 20, totalSessions: 40 };
  const painLevel = 4;
  const [homeMessage, setHomeMessage] = useState(HOME_MESSAGES[0]);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const progressPercent = (stats.completedSessions / stats.totalSessions) * 100;

  useFocusEffect(
    useCallback(() => {
      setHomeMessage((previous) => {
        const nextOptions = HOME_MESSAGES.filter(
          (message) => message !== previous,
        );
        if (nextOptions.length === 0) return previous;
        return nextOptions[Math.floor(Math.random() * nextOptions.length)];
      });
    }, []),
  );

  useEffect(() => {
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.04,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
    );

    pulseLoop.start();
    return () => pulseLoop.stop();
  }, [pulseAnim]);

  return (
    <LinearGradient
      colors={[Colors.backgroundStart, Colors.backgroundEnd]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.gradient}
    >
      <View style={[styles.container, { paddingBottom: tabBarHeight + 56 }]}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hei, Anna</Text>
          <Text style={styles.subtitle}>Velkommen til din Rehab-reise</Text>
        </View>

        <Pressable
          style={styles.statsContainer}
          onPress={() => router.push("/(tabs)/minreise")}
        >
          <View style={styles.ringItem}>
            <ProgressCircle
              size={112}
              progress={progressPercent}
              strokeColor="#0066ff"
              valueText={`${stats.completedSessions}/${stats.totalSessions}`}
              valueColor={Colors.black}
            />
            <View style={styles.statCardTitleRow}>
              <Text numberOfLines={2} style={styles.statCardTitle}>
                Økter
              </Text>
            </View>
          </View>

          <View style={styles.ringItem}>
            <ProgressCircle
              size={112}
              progress={painLevel * 10}
              strokeColor="#00dd44"
              valueText={`${painLevel}/10`}
              valueColor={Colors.black}
            />
            <View style={styles.statCardTitleRow}>
              <Text numberOfLines={2} style={styles.statCardTitle}>
                Smerte
              </Text>
            </View>
          </View>

          <View style={styles.ringItem}>
            <ProgressCircle
              size={112}
              progress={75}
              strokeColor="#00ddff"
              valueText="75%"
              valueColor={Colors.black}
            />
            <View style={styles.statCardTitleRow}>
              <Text numberOfLines={2} style={styles.statCardTitle}>
                Progresjon
              </Text>
            </View>
          </View>
        </Pressable>

        <View style={styles.messageCard}>
          <Text style={styles.messageText}>{homeMessage}</Text>
        </View>

        {/* START KNAPP MED IKON */}
        <Animated.View
          style={[
            styles.startButtonPulse,
            { transform: [{ scale: pulseAnim }] },
          ]}
        >
          <Pressable
            style={({ pressed }) => [
              styles.startButton,
              pressed && styles.startButtonPressed,
            ]}
            onPress={() => router.push("/dagensTrening")}
          >
            <LinearGradient
              colors={["#ffffff", "#e8f0ff", "#dbe7ff"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientButton}
            >
              <Text style={styles.startText}>Start{"\n"}trening</Text>
              <Text style={styles.startHint}>Trykk her</Text>

              <MaterialCommunityIcons
                name="dumbbell"
                size={38}
                color={Colors.black}
                style={styles.icon}
              />
            </LinearGradient>
          </Pressable>
        </Animated.View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: {
    flex: 1,
    paddingTop: 120,
    alignItems: "center",
    overflow: "hidden",
  },
  header: { alignItems: "center", marginBottom: 50 },
  greeting: { fontSize: 34, fontWeight: "600", color: Colors.white },
  subtitle: { fontSize: 22, marginTop: 8, color: Colors.white, opacity: 0.9 },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: -30,
    marginBottom: 14,
    paddingTop: 16,
    paddingHorizontal: 12,
    paddingBottom: 16,
  },
  ringItem: {
    alignItems: "center",
    width: 140,
  },
  statCardTitle: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  statCardTitleRow: {
    marginTop: 8,
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  detailPill: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.78)",
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
  },
  detailText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },
  arrowPill: {
    marginTop: 6,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  detailPillText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  messageCard: {
    backgroundColor: "transparent",
    marginTop: 18,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginBottom: 40,
  },
  messageText: {
    color: Colors.white,
    fontSize: 24,
    fontWeight: "600",
    textAlign: "center",
    opacity: 0.95,
  },

  startButtonPulse: {
    shadowColor: "#b9d0ff",
    shadowOpacity: 0.8,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 18,
    elevation: 18,
    borderRadius: 92.5,
  },

  startButton: {
    width: 185,
    height: 185,
    borderRadius: 92.5,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 0,
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.98)",
    shadowColor: Colors.black,
    shadowOpacity: 0.45,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 16,
    elevation: 20,
  },
  gradientButton: {
    width: "100%",
    height: "100%",
    borderRadius: 92.5,
    alignItems: "center",
    justifyContent: "center",
  },
  startButtonPressed: {
    transform: [{ scale: 0.96 }],
    shadowOpacity: 0.25,
    elevation: 10,
  },
  startText: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.black,
    textAlign: "center",
  },
  startHint: {
    marginTop: 6,
    color: Colors.black,
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.4,
  },
  icon: {
    marginTop: 8,
  },
});
