// app/(tabs)/minreise.tsx
import GradientBackground from "@/components/GradientBackground";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Svg, { Polyline, Circle as SvgCircle } from "react-native-svg";

type WeekData = {
  week: number;
  completed: number;
  total: number;
  avgPain: number;
  prevAvgPain?: number;
  isCurrent?: boolean;
};

const weeks: WeekData[] = [
  { week: 1, completed: 4, total: 4, avgPain: 7.2 },
  { week: 2, completed: 4, total: 4, avgPain: 6.5, prevAvgPain: 7.2 },
  { week: 3, completed: 4, total: 4, avgPain: 5.1, prevAvgPain: 6.5 },
  { week: 4, completed: 4, total: 4, avgPain: 4.3, prevAvgPain: 5.1 },
  { week: 5, completed: 4, total: 4, avgPain: 3.4, prevAvgPain: 4.3 },
  {
    week: 6,
    completed: 2,
    total: 4,
    avgPain: 2.0,
    prevAvgPain: 3.4,
    isCurrent: true,
  },
];

export default function MinReiseScreen() {
  const tabBarHeight = useBottomTabBarHeight();

  const totalWeeks = weeks.length;
  const totalSessions = weeks.reduce((sum, w) => sum + w.completed, 0);
  const currentWeek = weeks.find((w) => w.isCurrent);
  const currentPain = currentWeek?.avgPain ?? 0;
  const sessionsPerWeekGoal = weeks[0]?.total ?? 0;

  const chartWidth = 280;
  const chartHeight = 130;
  const painPoints = weeks
    .map((w, index) => {
      const x = (index / (weeks.length - 1)) * chartWidth;
      const y = chartHeight - (w.avgPain / 10) * chartHeight;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <GradientBackground>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: tabBarHeight + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Min reise</Text>
          <Text style={styles.subtitle}>
            Her kan du se progresjonen din siden du startet
          </Text>
        </View>

        {/* Summary stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{totalWeeks}</Text>
            <Text style={styles.statLabel}>fullførte uker</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{totalSessions}</Text>
            <Text style={styles.statLabel}>fullførte økter</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{currentPain.toFixed(1)}</Text>
            <Text style={styles.statLabel}>nåværende smerte</Text>
          </View>
        </View>

        {/* Graph: sessions per week */}
        <View style={styles.graphCard}>
          <Text style={styles.graphTitle}>Økter per uke</Text>
          <Text style={styles.graphSubtitle}>
            Fullførte økter av {sessionsPerWeekGoal} planlagte
          </Text>

          <View style={styles.barChartRow}>
            {weeks.map((w) => {
              const percent = (w.completed / w.total) * 100;
              return (
                <View key={`sessions-${w.week}`} style={styles.barItem}>
                  <View style={styles.barTrack}>
                    <View style={[styles.barFill, { height: `${percent}%` }]} />
                  </View>
                  <Text style={styles.barValue}>{w.completed}</Text>
                  <Text style={styles.barLabel}>U{w.week}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Graph: pain trend */}
        <View style={styles.graphCard}>
          <Text style={styles.graphTitle}>Smerteutvikling</Text>
          <Text style={styles.graphSubtitle}>
            Gjennomsnittlig smerte (1-10) siden start
          </Text>

          <View style={styles.lineChartArea}>
            <View style={styles.yAxisLabels}>
              {[10, 8, 6, 4, 2].map((value) => (
                <Text key={`y-${value}`} style={styles.yAxisValue}>
                  {value}
                </Text>
              ))}
            </View>

            <View>
              <View style={styles.lineChartWrap}>
                <Svg width={chartWidth} height={chartHeight + 8}>
                  <Polyline
                    points={painPoints}
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth={3}
                  />
                  {weeks.map((w, index) => {
                    const x = (index / (weeks.length - 1)) * chartWidth;
                    const y = chartHeight - (w.avgPain / 10) * chartHeight;
                    return (
                      <SvgCircle
                        key={`pain-dot-${w.week}`}
                        cx={x}
                        cy={y}
                        r={4.5}
                        fill="#ffffff"
                        stroke="#22d3ee"
                        strokeWidth={2}
                      />
                    );
                  })}
                </Svg>
              </View>

              <View style={[styles.lineLabelsRow, { width: chartWidth }]}>
                {weeks.map((w) => (
                  <Text
                    key={`pain-week-${w.week}`}
                    style={styles.lineWeekLabel}
                  >
                    U{w.week}
                  </Text>
                ))}
              </View>
            </View>
          </View>

          <View style={styles.currentPainBadge}>
            <Text style={styles.currentPainText}>
              Nåværende smerte: {currentPain.toFixed(1)} / 10
            </Text>
          </View>
        </View>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: 20,
    paddingTop: 80,
    alignItems: "stretch",
  },

  // Header
  header: { marginBottom: 28 },
  title: {
    fontSize: 36,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 17,
    color: "rgba(255,255,255,0.82)",
    fontWeight: "500",
  },

  // Stats row
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.28)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.55)",
    paddingVertical: 14,
    paddingHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: {
    fontSize: 25,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "rgba(255,255,255,0.78)",
    letterSpacing: 0.3,
    textAlign: "center",
  },

  // Graph cards
  graphCard: {
    backgroundColor: "rgba(255,255,255,0.22)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.38)",
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  graphTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 4,
  },
  graphSubtitle: {
    fontSize: 15,
    color: "rgba(255,255,255,0.85)",
    marginBottom: 12,
  },
  barChartRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 8,
  },
  barItem: {
    flex: 1,
    alignItems: "center",
  },
  barTrack: {
    width: "100%",
    maxWidth: 24,
    height: 110,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.22)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.32)",
    overflow: "hidden",
    justifyContent: "flex-end",
    marginBottom: 6,
  },
  barFill: {
    width: "100%",
    backgroundColor: "#22d3ee",
    borderRadius: 999,
    minHeight: 6,
  },
  barValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#ffffff",
  },
  barLabel: {
    fontSize: 13,
    color: "rgba(255,255,255,0.82)",
    marginTop: 2,
  },
  lineChartArea: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "center",
    gap: 6,
  },
  yAxisLabels: {
    height: 138,
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingTop: 2,
  },
  yAxisValue: {
    fontSize: 12,
    fontWeight: "600",
    color: "rgba(255,255,255,0.85)",
  },
  lineChartWrap: {
    alignItems: "center",
    marginBottom: 4,
  },
  lineLabelsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    paddingHorizontal: 2,
    marginBottom: 10,
  },
  lineWeekLabel: {
    fontSize: 13,
    color: "rgba(255,255,255,0.82)",
    width: 28,
    textAlign: "center",
  },
  currentPainBadge: {
    alignSelf: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  currentPainText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#ffffff",
  },
});
