import GradientBackground from "@/components/GradientBackground";
import BackButton from "@/components/ui/BackButton";
import { Colors } from "@/constants/theme";
import { useHistory } from "@/store/HistoryContext";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type CalendarCell = {
  day?: number;
  isDone?: boolean;
};

const WEEKDAY_LABELS = ["Man", "Tir", "Ons", "Tor", "Fre", "Lør", "Søn"];

function getMondayFirstWeekday(date: Date) {
  const jsDay = date.getDay();
  return jsDay === 0 ? 6 : jsDay - 1;
}

function extractDayFromHistoryDate(rawDate: string): number | null {
  const match = rawDate.match(/(\d{1,2})\./);
  if (!match) return null;
  const day = Number(match[1]);
  return Number.isFinite(day) ? day : null;
}

export default function KalenderScreen() {
  const router = useRouter();
  const { history } = useHistory();

  // State for current viewing month
  const [currentDate, setCurrentDate] = useState(new Date());
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const monthName = currentDate.toLocaleDateString("no-NO", { month: "long" });
  const year = currentYear;

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const startOffset = getMondayFirstWeekday(firstDayOfMonth);

  const completedDays = new Set<number>();
  history.forEach((entry) => {
    const day = extractDayFromHistoryDate(entry.date);
    if (day && day >= 1 && day <= daysInMonth) {
      completedDays.add(day);
    }
  });

  const cells: CalendarCell[] = [];

  for (let i = 0; i < startOffset; i += 1) {
    cells.push({});
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({ day, isDone: completedDays.has(day) });
  }

  while (cells.length % 7 !== 0) {
    cells.push({});
  }

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.headerRow}>
          <BackButton onPress={() => router.back()} />
          <Text style={styles.title}>Kalender</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.monthHeader}>
          <View style={styles.monthNavRow}>
            <TouchableOpacity
              onPress={goToPreviousMonth}
              style={styles.navButton}
            >
              <Text style={styles.navButtonText}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.monthTitle}>
              {monthName.charAt(0).toUpperCase() + monthName.slice(1)} {year}
            </Text>
            <TouchableOpacity onPress={goToNextMonth} style={styles.navButton}>
              <Text style={styles.navButtonText}>›</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.monthSubtitle}>
            Grønne sirkler viser dager med gjennomførte økter
          </Text>
        </View>

        <View style={styles.calendarCard}>
          <View style={styles.weekdaysRow}>
            {WEEKDAY_LABELS.map((label) => (
              <Text key={label} style={styles.weekdayText}>
                {label}
              </Text>
            ))}
          </View>

          <View style={styles.grid}>
            {cells.map((cell, index) => (
              <View key={`cell-${index}`} style={styles.cell}>
                {cell.day ? (
                  <View
                    style={[
                      styles.dayCircle,
                      cell.isDone && styles.dayCircleDone,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        cell.isDone && styles.dayTextDone,
                      ]}
                    >
                      {cell.day}
                    </Text>
                  </View>
                ) : null}
              </View>
            ))}
          </View>
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  headerSpacer: {
    width: 44,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: Colors.white,
  },
  monthHeader: {
    marginBottom: 16,
  },
  monthTitle: {
    color: Colors.white,
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 4,
  },
  monthNavRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  navButton: {
    padding: 8,
  },
  navButtonText: {
    color: Colors.white,
    fontSize: 32,
    fontWeight: "300",
  },
  monthSubtitle: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 14,
    fontWeight: "500",
  },
  calendarCard: {
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.26)",
    padding: 14,
  },
  weekdaysRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  weekdayText: {
    width: "14.28%",
    textAlign: "center",
    color: "rgba(255,255,255,0.78)",
    fontSize: 13,
    fontWeight: "700",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  cell: {
    width: "14.28%",
    alignItems: "center",
    marginBottom: 10,
  },
  dayCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  dayCircleDone: {
    backgroundColor: "rgba(0,221,68,0.22)",
    borderColor: "#00dd44",
    borderWidth: 2,
  },
  dayText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: "600",
  },
  dayTextDone: {
    color: "#e9fff1",
    fontWeight: "800",
  },
});
