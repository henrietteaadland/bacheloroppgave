// app/smertedagbok.tsx
import GradientBackground from "@/components/GradientBackground";
import BackButton from "@/components/ui/BackButton";
import { Colors } from "@/constants/theme";
import { useHistory } from "@/store/HistoryContext";
import Slider from "@react-native-community/slider";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Smertedagbok() {
  const router = useRouter();
  const { addSmerte, updateSmerte, getEntry } = useHistory();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const isEditing = !!id;

  const [smertested, setSmertested] = useState("");
  const [ovelse, setOvelse] = useState("");
  const [melding, setMelding] = useState("");
  const [smertenivå, setSmertenivå] = useState(5);

  useEffect(() => {
    if (id) {
      const entry = getEntry(id);
      if (entry?.type === "smerte") {
        setSmertested(entry.smertested);
        setMelding(entry.melding);
        setSmertenivå(entry.smertenivå);
      }
    }
  }, [id]);

  const today = new Date().toLocaleDateString("no-NO", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <GradientBackground>
      <View style={styles.container}>
        {/* Ny BackButton */}
        <View style={styles.backButtonWrapper}>
          <BackButton onPress={() => router.back()} />
        </View>

        {/* Hvit kort-boks */}
        <View style={styles.whiteBox}>
          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Text style={styles.title}>Smertedagbok</Text>
            <Text style={styles.date}>{today}</Text>

            {/* Inputfelter */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Smertested:</Text>
              <TextInput
                style={styles.input}
                placeholder="Skriv inn her"
                placeholderTextColor={Colors.black}
                value={smertested}
                onChangeText={setSmertested}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Melding:</Text>
              <TextInput
                style={[styles.input, styles.multilineInput]}
                placeholder="Skriv inn her"
                placeholderTextColor={Colors.black}
                value={melding}
                onChangeText={setMelding}
                multiline
              />
            </View>

            {/* Smertenivå */}
            <View style={styles.smertenivåContainer}>
              <Text style={styles.label}>Velg smertenivå:</Text>
              <Slider
                style={styles.slider}
                minimumValue={1}
                maximumValue={10}
                step={1}
                value={smertenivå}
                onValueChange={(value) => setSmertenivå(value)}
                minimumTrackTintColor={Colors.black}
                maximumTrackTintColor="rgba(0,0,0,0.2)"
                thumbTintColor={Colors.black}
              />
              <View style={styles.sliderScale}>
                <View style={styles.sliderScaleBadge}>
                  <Text style={styles.sliderScaleText}>1</Text>
                </View>
                <View style={styles.sliderScaleBadge}>
                  <Text style={styles.sliderScaleText}>10</Text>
                </View>
              </View>
              <View style={styles.selectedLevelBadge}>
                <Text style={styles.sliderText}>Valgt nivå: {smertenivå}</Text>
              </View>
            </View>

            {/* Lagre-knapp */}
            <TouchableOpacity
              style={styles.saveButton}
              onPress={() => {
                if (isEditing && id) {
                  updateSmerte(id, { smertested, melding, smertenivå });
                } else {
                  addSmerte({ smertested, melding, smertenivå });
                }
                router.back();
              }}
            >
              <Text style={styles.saveButtonText}>Lagre</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 70,
    paddingHorizontal: 15,
    paddingBottom: 16,
  },
  backButtonWrapper: {
    position: "absolute",
    top: 56,
    left: 16,
    zIndex: 10,
  },
  whiteBox: {
    flex: 1,
    backgroundColor: "#f3f8ff",
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 10,
    marginBottom: 16,
    marginTop: 80,
    shadowColor: Colors.black,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 8,
    color: Colors.black,
  },
  date: {
    fontSize: 18,
    marginBottom: 22,
    color: Colors.black,
    opacity: 0.7,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 21,
    marginBottom: 8,
    color: Colors.black,
    fontWeight: "700",
  },
  input: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 19,
    borderWidth: 1.5,
    borderColor: Colors.black,
    color: Colors.black,
  },
  multilineInput: {
    minHeight: 120,
    textAlignVertical: "top",
  },
  smertenivåContainer: {
    marginTop: 14,
    marginBottom: 18,
  },
  slider: {
    width: "100%",
    height: 46,
    marginTop: 12,
  },
  sliderScale: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 2,
  },
  sliderScaleBadge: {
    minWidth: 44,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: Colors.black,
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: Colors.white,
  },
  sliderScaleText: {
    fontSize: 16,
    color: Colors.black,
    fontWeight: "700",
  },
  selectedLevelBadge: {
    marginTop: 12,
    alignSelf: "center",
    borderWidth: 1.5,
    borderColor: Colors.black,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 18,
    backgroundColor: Colors.white,
  },
  sliderText: {
    textAlign: "center",
    fontSize: 20,
    color: Colors.black,
    fontWeight: "600",
  },
  saveButton: {
    backgroundColor: Colors.black,
    borderRadius: 14,
    paddingVertical: 18,
    marginTop: 14,
    alignItems: "center",
  },
  saveButtonText: {
    color: Colors.white,
    fontWeight: "bold",
    fontSize: 22,
  },
});
