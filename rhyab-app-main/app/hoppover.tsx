// app/hoppover.tsx
import GradientBackground from "@/components/GradientBackground";
import BackButton from "@/components/ui/BackButton";
import { Colors } from "@/constants/theme";
import { useHistory } from "@/store/HistoryContext";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Hoppover() {
  const router = useRouter();
  const { history, addHoppover, updateHoppover, getEntry } = useHistory();
  const { id, currentIndex } = useLocalSearchParams<{
    id?: string;
    currentIndex?: string;
  }>();

  const todayDate = new Date().toLocaleDateString("no-NO", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const existingTodayPainEntry = history.find(
    (entry) => entry.type === "smerte" && entry.date === todayDate,
  );
  const isEditing = !!id;
  const [selectedOption, setSelectedOption] = useState("Øvelse");
  const [reasons, setReasons] = useState({
    tooMuchPain: false,
    tired: false,
    unsure: false,
    needGuidance: false,
    other: false,
  });
  const [otherReason, setOtherReason] = useState("");

  const reasonKeys: (keyof typeof reasons)[] = [
    "tooMuchPain",
    "tired",
    "unsure",
    "needGuidance",
    "other",
  ];

  useEffect(() => {
    if (id) {
      const entry = getEntry(id);
      if (entry?.type === "hoppover") {
        setSelectedOption(entry.selectedOption);
        setOtherReason(entry.otherReason);
        const savedLabels = new Set(entry.reasons);
        setReasons({
          tooMuchPain: savedLabels.has("For mye smerter"),
          tired: savedLabels.has("Sliten / umotivert"),
          unsure: savedLabels.has("Usikker på øvelse"),
          needGuidance: savedLabels.has("Trenger mer veiledning"),
          other: savedLabels.has("Annet"),
        });
      }
    }
  }, [id]);

  const toggleReason = (key: keyof typeof reasons) => {
    setReasons((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <GradientBackground>
      <View style={styles.backButtonWrapper}>
        <BackButton onPress={() => router.back()} />
      </View>

      <View style={styles.container}>
        <Text style={styles.title}>Velg årsak</Text>

        <Text style={styles.subtitle}>Hopp over</Text>

        {/* Toggle between Øvelse and Hele dagen */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={
              selectedOption === "Øvelse"
                ? [styles.toggleButton, styles.toggleButtonSelected]
                : styles.toggleButton
            }
            onPress={() => setSelectedOption("Øvelse")}
            activeOpacity={0.7}
          >
            <Text
              style={
                selectedOption === "Øvelse"
                  ? styles.toggleTextSelected
                  : styles.toggleText
              }
            >
              Øvelse
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={
              selectedOption === "Hele dagen"
                ? [styles.toggleButton, styles.toggleButtonSelected]
                : styles.toggleButton
            }
            onPress={() => setSelectedOption("Hele dagen")}
            activeOpacity={0.7}
          >
            <Text
              style={
                selectedOption === "Hele dagen"
                  ? styles.toggleTextSelected
                  : styles.toggleText
              }
            >
              Hele dagen
            </Text>
          </TouchableOpacity>
        </View>

        {/* Reasons */}
        <View style={styles.reasonsContainer}>
          {Object.entries(reasons).map(([key, value]) => (
            <TouchableOpacity
              key={key}
              style={styles.reasonItem}
              onPress={() => toggleReason(key as keyof typeof reasons)}
            >
              <View
                style={
                  value
                    ? [styles.checkbox, styles.checkboxSelected]
                    : styles.checkbox
                }
              >
                {value && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.reasonText}>{getReasonLabel(key)}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Other reason input */}
        <TextInput
          style={styles.textArea}
          placeholder="Skriv årsaken her"
          placeholderTextColor={Colors.black}
          value={otherReason}
          onChangeText={setOtherReason}
          multiline
        />

        {/* Confirm Button */}
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={() => {
            const selectedReasons = Object.entries(reasons)
              .filter(([, v]) => v)
              .map(([k]) => getReasonLabel(k));

            if (isEditing && id) {
              updateHoppover(id, {
                selectedOption,
                reasons: selectedReasons,
                otherReason,
              });
              router.back();
              return;
            }

            addHoppover({
              selectedOption,
              reasons: selectedReasons,
              otherReason,
            });

            if (selectedOption === "Hele dagen") {
              if (existingTodayPainEntry) {
                router.replace({
                  pathname: "/smertedagbok",
                  params: { id: existingTodayPainEntry.id },
                });
              } else {
                router.replace("/smertedagbok");
              }
              return;
            }

            const index = Number(currentIndex ?? 0);

            if (selectedOption === "Øvelse") {
              router.replace({
                pathname: "/dagensTrening",
                params: {
                  resumeIndex: String(index + 1),
                  openModal: "true",
                },
              });
            } else {
              router.replace("/(tabs)/hjem");
            }
          }}
        >
          <Text style={styles.confirmButtonText}>Bekreft</Text>
        </TouchableOpacity>
      </View>
    </GradientBackground>
  );
}

const getReasonLabel = (key: string) => {
  switch (key) {
    case "tooMuchPain":
      return "For mye smerter";
    case "tired":
      return "Sliten / umotivert";
    case "unsure":
      return "Usikker på øvelse";
    case "needGuidance":
      return "Trenger mer veiledning";
    case "other":
      return "Annet";
    default:
      return "";
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
  },
  backButtonWrapper: {
    position: "absolute",
    top: 56,
    left: 16,
    zIndex: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.white,
    textAlign: "left",
    marginTop: 100,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: "600",
    color: Colors.white,
    textAlign: "left",
    marginBottom: 10,
  },
  toggleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 999,
    padding: 6,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.26)",
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    borderRadius: 999,
    backgroundColor: "transparent",
  },
  toggleButtonSelected: {
    backgroundColor: Colors.black,
  },
  toggleText: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 20,
    fontWeight: "600",
  },
  toggleTextSelected: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: "700",
  },
  reasonsContainer: {
    marginBottom: 28,
  },
  reasonItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderWidth: 2,
    borderColor: "#d1d5db",
    borderRadius: 6,
    marginRight: 14,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxSelected: {
    backgroundColor: Colors.black,
    borderColor: Colors.black,
  },
  checkmark: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: "bold",
  },
  reasonText: {
    fontSize: 20,
    color: Colors.white,
    fontWeight: "500",
  },
  textArea: {
    height: 190,
    width: "100%",
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: 14,
    padding: 14,
    backgroundColor: Colors.white,
    fontSize: 18,
    color: Colors.black,
    textAlignVertical: "top",
    marginBottom: 30,
  },
  confirmButton: {
    backgroundColor: Colors.black,
    borderRadius: 24,
    paddingVertical: 18,
    alignItems: "center",
  },
  confirmButtonText: {
    color: Colors.white,
    fontSize: 24,
    fontWeight: "bold",
  },
});
