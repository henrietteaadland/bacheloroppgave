// app/dagensTrening.tsx
import GradientBackground from "@/components/GradientBackground";
import BackButton from "@/components/ui/BackButton";
import SkipExerciseButton from "@/components/ui/SkipExerciseButton";
import StartExerciseButton from "@/components/ui/StartExerciseButton";
import { Colors } from "@/constants/theme";
import { useHistory } from "@/store/HistoryContext";
import Slider from "@react-native-community/slider";
import { useLocalSearchParams, useRouter } from "expo-router";

import { useEffect, useState } from "react";
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type SetEntry = { kg: string; reps: string; checked: boolean };

type TodayExercise = {
  name: string;
  emoji: string;
  sets: number;
  reps: string;
  kg: string;
  sub: string;
  howTo: string;
};

const TODAYS_EXERCISES: TodayExercise[] = [
  {
    name: "Knebøy",
    emoji: "🏋️",
    sets: 3,
    reps: "10",
    kg: "50",
    sub: "3 sets · 10 reps · 50 kg",
    howTo:
      "Stå med føttene i hoftebredde. Senk hoftene bak og ned med rett rygg, og press deg kontrollert opp igjen.",
  },
  {
    name: "Clamshells",
    emoji: "🦀",
    sets: 3,
    reps: "15",
    kg: "0",
    sub: "3 sets · 15 reps · Kroppsvekt",
    howTo:
      "Ligg på siden med bøyde knær. Hold føttene samlet og løft øverste kne rolig opp uten å rotere bekkenet.",
  },
  {
    name: "Hip abduction",
    emoji: "🦵",
    sets: 3,
    reps: "15",
    kg: "0",
    sub: "3 sets · 15 reps · Kroppsvekt",
    howTo:
      "Ligg på siden med strak overkropp. Løft øverste ben rett opp i kontrollert tempo, og senk rolig ned.",
  },
  {
    name: "Quadruped hip ext.",
    emoji: "🐾",
    sets: 3,
    reps: "12",
    kg: "0",
    sub: "3 sets · 12 reps · Kroppsvekt",
    howTo:
      "Stå på alle fire. Stram kjernen og strekk ett ben bakover uten å svaie i korsryggen, før du returnerer kontrollert.",
  },
];

export default function DagensTreningScreen() {
  const { resumeIndex, openModal } = useLocalSearchParams<{
    resumeIndex?: string;
    openModal?: string;
  }>();
  const router = useRouter();
  const { addSmerte } = useHistory();
  const [showModal, setShowModal] = useState(false);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [showPainModal, setShowPainModal] = useState(false);
  const [smertenivå, setSmertenivå] = useState(5);
  const [showMotivationPopup, setShowMotivationPopup] = useState(false);

  const currentExercise = TODAYS_EXERCISES[currentExerciseIndex];

  const makeSets = (ex: TodayExercise): SetEntry[] =>
    Array.from({ length: ex.sets }, () => ({
      kg: ex.kg,
      reps: ex.reps,
      checked: false,
    }));

  const [sets, setSets] = useState<SetEntry[]>(() =>
    makeSets(TODAYS_EXERCISES[0]),
  );

  const today = new Date().toLocaleDateString("no-NO", {
    day: "numeric",
    month: "long",
  });

  useEffect(() => {
    if (openModal === "true" && resumeIndex !== undefined) {
      const index = Number(resumeIndex);

      if (index < TODAYS_EXERCISES.length) {
        setCurrentExerciseIndex(index);
        setSets(makeSets(TODAYS_EXERCISES[index]));
        setShowModal(true);
      } else {
        setShowModal(false);
        setShowPainModal(true);
      }
    }
  }, [openModal, resumeIndex]);

  const toggleSet = (index: number) => {
    setSets((prev) =>
      prev.map((s, i) => (i === index ? { ...s, checked: !s.checked } : s)),
    );
  };

  const updateSet = (index: number, field: "kg" | "reps", value: string) => {
    setSets((prev) =>
      prev.map((s, i) => (i === index ? { ...s, [field]: value } : s)),
    );
  };

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/(tabs)/hjem");
  };

  const showExerciseInfo = (exercise: TodayExercise) => {
    Alert.alert(exercise.name, exercise.howTo);
  };

  const openExerciseModal = () => {
    setCurrentExerciseIndex(0);
    setSets(makeSets(TODAYS_EXERCISES[0]));
    setShowModal(true);
  };

  const closeExerciseModal = () => {
    setShowModal(false);
  };

  const goToNextExercise = () => {
    const nextIndex = currentExerciseIndex + 1;
    if (nextIndex < TODAYS_EXERCISES.length) {
      setCurrentExerciseIndex(nextIndex);
      setSets(makeSets(TODAYS_EXERCISES[nextIndex]));
    } else {
      // Åpne smerteskalaen når alle øvelsene er ferdig
      setShowModal(false); // Close exercise modal first
      setShowPainModal(true);
    }
  };

  const goToPreviousExercise = () => {
    const previousIndex = currentExerciseIndex - 1;
    if (previousIndex >= 0) {
      setCurrentExerciseIndex(previousIndex);
      setSets(makeSets(TODAYS_EXERCISES[previousIndex]));
    }
  };

  const handleSavePainLevel = () => {
    // Lagre smertedagbok-oppføringen
    addSmerte({
      smertested: "Etter trening",
      melding: "Registrert etter gjennomført økt",
      smertenivå,
    });
    setShowPainModal(false);
    setShowMotivationPopup(true);
  };

  const handleMotivationClose = () => {
    setShowMotivationPopup(false);
    setShowModal(false);
    router.replace("/(tabs)/hjem");
  };

  const allSetsDone = sets.every((set) => set.checked);
  const canGoPrevious = currentExerciseIndex > 0;
  const isLastExercise = currentExerciseIndex === TODAYS_EXERCISES.length - 1;

  const completeExercise = () => {
    if (!allSetsDone) {
      Alert.alert(
        "Fullfør alle sett",
        "Du må fullføre alle sett før du kan fortsette.",
      );
      return;
    }
    goToNextExercise();
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <BackButton onPress={handleBackPress} />
          <View style={styles.headerTextCol}>
            <View style={styles.headerTitleRow}>
              <Text style={styles.headerToday}>I dag</Text>
              <View style={styles.dateTrigger}>
                <Text style={styles.headerDate}>{today}</Text>
              </View>
            </View>
            <View style={styles.headerDivider} />
          </View>
        </View>

        {/* Exercise list */}
        <Text style={styles.oversiktLabel}>Oversikt</Text>
        <ScrollView
          style={styles.exerciseList}
          contentContainerStyle={styles.exerciseListContent}
          showsVerticalScrollIndicator={false}
        >
          {TODAYS_EXERCISES.map((ex, i) => (
            <View key={ex.name} style={styles.exerciseListItem}>
              <View style={styles.exerciseListNum}>
                <Text style={styles.exerciseListNumText}>{i + 1}</Text>
              </View>
              <View style={styles.exerciseListItemLeft}>
                <Text style={styles.exerciseListName}>{ex.name}</Text>
                <Text style={styles.exerciseListSub}>{ex.sub}</Text>
              </View>
              <TouchableOpacity
                style={styles.exerciseInfoBtn}
                onPress={() => showExerciseInfo(ex)}
                activeOpacity={0.8}
              >
                <Text style={styles.exerciseInfoBtnText}>i</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        {/* Bottom buttons */}
        <View style={styles.bottomBtns}>
          <StartExerciseButton onPress={openExerciseModal} />
        </View>
      </SafeAreaView>

      <Modal
        visible={showModal}
        animationType="slide"
        onRequestClose={closeExerciseModal}
      >
        <GradientBackground>
          <SafeAreaView style={styles.modalRoot}>
            <View style={styles.modalBackButtonWrapper}>
              <BackButton onPress={closeExerciseModal} />
            </View>

            <ScrollView
              style={styles.modalScroll}
              contentContainerStyle={styles.modalScrollContent}
              showsVerticalScrollIndicator={false}
            >
              {/* Header */}
              <View style={styles.modalTopHeader}>
                <Text style={styles.headerToday}>I dag</Text>
                <View style={styles.dateTrigger}>
                  <Text style={styles.headerDate}>{today}</Text>
                </View>
              </View>

              {/* Exercise title and subtitle */}
              <View style={styles.exerciseTitleSection}>
                <Text style={styles.exerciseTitleText}>
                  {currentExercise.name}
                </Text>
                <Text style={styles.exerciseSubtitleText}>
                  {currentExercise.sub}
                </Text>
              </View>

              {/* Instructions */}
              <View style={styles.instructionsSection}>
                <Text style={styles.instructionsTitle}>
                  Slik gjør du øvelsen:
                </Text>
                <Text style={styles.instructionsText}>
                  {currentExercise.howTo}
                </Text>
              </View>

              {/* Sets */}
              <View style={styles.setsSection}>
                <Text style={styles.setsTitle}>Sett:</Text>
                {sets.map((set, i) => {
                  const isDone = set.checked;

                  return (
                    <View key={i} style={styles.setRow}>
                      {/* Set number and label */}
                      <Text style={styles.setLabel}>Sett {i + 1}</Text>

                      {/* KG and Reps inputs */}
                      <View style={styles.inputsContainer}>
                        <View style={styles.inputGroup}>
                          <Text style={styles.inputLabel}>KG</Text>
                          <TextInput
                            style={styles.setInput}
                            value={set.kg}
                            onChangeText={(v) => updateSet(i, "kg", v)}
                            keyboardType="numeric"
                            placeholder="0"
                          />
                        </View>
                        <View style={styles.inputGroup}>
                          <Text style={styles.inputLabel}>Reps</Text>
                          <TextInput
                            style={styles.setInput}
                            value={set.reps}
                            onChangeText={(v) => updateSet(i, "reps", v)}
                            keyboardType="numeric"
                            placeholder="0"
                          />
                        </View>
                      </View>

                      {/* Checkbox */}
                      <TouchableOpacity
                        style={[
                          styles.setCheckbox,
                          isDone && styles.setCheckboxDone,
                        ]}
                        onPress={() => toggleSet(i)}
                        activeOpacity={0.7}
                      >
                        {isDone && <Text style={styles.checkMark}>✓</Text>}
                      </TouchableOpacity>
                    </View>
                  );
                })}
              </View>

              {/* Complete button */}
              <TouchableOpacity
                style={[
                  styles.completeButton,
                  !allSetsDone && styles.completeButtonDisabled,
                ]}
                onPress={completeExercise}
                disabled={!allSetsDone}
                activeOpacity={0.8}
              >
                <Text style={styles.completeButtonText}>Fullfør øvelse</Text>
              </TouchableOpacity>

              {/* Skip button */}
              <View style={styles.modalSkipButtonWrapper}>
                <SkipExerciseButton
                  onPress={() => {
                    setShowModal(false);
                    setTimeout(() => {
                      router.push({
                        pathname: "/hoppover",
                        params: {
                          currentIndex: String(currentExerciseIndex),
                        },
                      });
                    }, 150);
                  }}
                />
              </View>
            </ScrollView>
          </SafeAreaView>
        </GradientBackground>
      </Modal>

      {/* Pain Scale Modal */}
      <Modal
        visible={showPainModal}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setShowPainModal(false)}
      >
        <View style={styles.painModalOverlay}>
          <View style={styles.painModalContent}>
            <Text style={styles.painModalTitle}>
              Hvor er smertenivået ditt?
            </Text>
            <Text style={styles.painModalSubtitle}>
              Hjelp oss med å spore din progress
            </Text>

            <View style={styles.sliderContainer}>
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

            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSavePainLevel}
            >
              <Text style={styles.saveButtonText}>Lagre</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Motivation Popup Modal */}
      <Modal
        visible={showMotivationPopup}
        animationType="fade"
        transparent={true}
        onRequestClose={handleMotivationClose}
      >
        <View style={styles.motivationModalOverlay}>
          <View style={styles.motivationModalContent}>
            <Text style={styles.motivationEmoji}>🎉</Text>
            <Text style={styles.motivationTitle}>Bra jobbet!</Text>
            <Text style={styles.motivationText}>
              Du har fullført dagens økt! Fortsett å holde motivasjonen oppe.
            </Text>

            <TouchableOpacity
              style={styles.motivationButton}
              onPress={handleMotivationClose}
            >
              <Text style={styles.motivationButtonText}>Tilbake til hjem</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  /* ── Main screen ── */
  safeArea: {
    flex: 1,
  },

  modalSkipButtonWrapper: {
    marginTop: 16,
    alignItems: "center",
    marginBottom: 20,
  },
  header: {
    flexDirection: "column",
    alignItems: "flex-start",
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 12,
  },
  headerTextCol: {
    width: "100%",
    marginTop: 12,
  },
  headerTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 12,
  },
  headerDivider: {
    width: "100%",
    height: 1,
    backgroundColor: "rgba(255,255,255,0.58)",
    marginBottom: 10,
  },
  dateTrigger: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginLeft: 12,
    paddingTop: 2,
  },
  headerToday: {
    fontSize: 27,
    fontWeight: "600",
    color: Colors.white,
  },
  headerDate: {
    fontSize: 25,
    fontWeight: "500",
    color: "rgba(255,255,255,0.95)",
  },
  modalHeaderDateText: {
    marginLeft: 0,
  },
  exerciseName: {
    fontSize: 39,
    fontWeight: "700",
    color: Colors.white,
    marginBottom: 8,
    letterSpacing: -0.1,
  },
  exerciseSub: {
    fontSize: 23,
    color: "rgba(255,255,255,0.92)",
    fontWeight: "500",
  },
  exerciseList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  oversiktLabel: {
    fontSize: 20,
    fontWeight: "700",
    color: "rgba(255,255,255,0.85)",
    paddingHorizontal: 16,
    paddingBottom: 8,
    paddingTop: 4,
  },
  exerciseListContent: {
    paddingTop: 8,
    paddingBottom: 8,
    gap: 10,
  },
  exerciseListItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    paddingVertical: 18,
    paddingHorizontal: 16,
    gap: 14,
  },
  exerciseListNum: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  exerciseListNumText: {
    fontSize: 16,
    fontWeight: "800",
    color: Colors.black,
  },
  exerciseInfoBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },
  exerciseInfoBtnText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 18,
  },
  exerciseListItemLeft: {
    flex: 1,
  },
  exerciseListEmoji: {
    fontSize: 36,
  },
  exerciseListName: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.white,
    marginBottom: 3,
  },
  exerciseListSub: {
    fontSize: 14,
    color: "rgba(255,255,255,0.72)",
    fontWeight: "500",
  },
  imageArea: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  imagePlaceholder: {
    width: "100%",
    flex: 1,
    maxHeight: 340,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    fontSize: 200,
    marginTop: -28,
  },
  progressLabel: {
    position: "absolute",
    right: 8,
    top: 0,
    zIndex: 5,
    color: Colors.white,
    fontSize: 18,
    fontWeight: "600",
    textAlign: "right",
    backgroundColor: "rgba(0,0,0,0.25)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  bottomBtns: {
    paddingHorizontal: 20,
    paddingBottom: 90,
    paddingTop: 6,
    gap: 12,
    alignItems: "center",
  },
  skipButtonOffset: {
    marginTop: 14,
  },

  /* ── Modal ── */
  modalRoot: {
    flex: 1,
    backgroundColor: "transparent",
  },
  modalBackButtonWrapper: {
    position: "absolute",
    top: 56,
    left: 16,
    zIndex: 30,
  },
  modalScroll: {
    flex: 1,
  },
  modalScrollContent: {
    paddingTop: 120,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  modalTopHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  exerciseTitleSection: {
    marginBottom: 24,
  },
  exerciseTitleText: {
    fontSize: 32,
    fontWeight: "700",
    color: Colors.white,
    marginBottom: 4,
  },
  exerciseSubtitleText: {
    fontSize: 16,
    color: "rgba(255,255,255,0.9)",
    fontWeight: "500",
  },
  instructionsSection: {
    marginBottom: 32,
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.white,
    marginBottom: 12,
  },
  instructionsText: {
    fontSize: 16,
    color: "rgba(255,255,255,0.95)",
    lineHeight: 24,
    fontWeight: "400",
  },
  setsSection: {
    marginBottom: 24,
  },
  setsTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.white,
    marginBottom: 12,
  },
  setRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  setLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.white,
    width: 70,
  },
  inputsContainer: {
    flex: 1,
    flexDirection: "row",
    gap: 12,
    marginHorizontal: 12,
  },
  inputGroup: {
    flex: 1,
    alignItems: "center",
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "rgba(255,255,255,0.7)",
    marginBottom: 6,
  },
  setInput: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    textAlign: "center",
    color: Colors.white,
    fontSize: 16,
    fontWeight: "500",
    width: "100%",
  },
  setCheckbox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  setCheckboxDone: {
    backgroundColor: Colors.white,
    borderColor: Colors.white,
  },
  completeButton: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 12,
  },
  completeButtonDisabled: {
    opacity: 0.5,
  },
  completeButtonText: {
    color: Colors.black,
    fontSize: 18,
    fontWeight: "600",
  },

  /* ── Pain Scale Modal ── */
  painModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  painModalContent: {
    backgroundColor: Colors.white,
    borderRadius: 24,
    padding: 24,
    width: "100%",
    alignItems: "center",
    shadowColor: Colors.black,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  painModalTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.black,
    marginBottom: 8,
    textAlign: "center",
  },
  painModalSubtitle: {
    fontSize: 16,
    color: "rgba(0,0,0,0.6)",
    marginBottom: 24,
    textAlign: "center",
  },
  sliderContainer: {
    width: "100%",
    marginBottom: 28,
  },
  slider: {
    width: "100%",
    height: 46,
    marginBottom: 12,
  },
  sliderScale: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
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
    paddingVertical: 16,
    width: "100%",
    alignItems: "center",
  },
  saveButtonText: {
    color: Colors.white,
    fontWeight: "700",
    fontSize: 18,
  },

  /* ── Motivation Modal ── */
  motivationModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  motivationModalContent: {
    backgroundColor: Colors.white,
    borderRadius: 24,
    padding: 32,
    width: "100%",
    alignItems: "center",
    shadowColor: Colors.black,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  motivationEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  motivationTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.black,
    marginBottom: 12,
    textAlign: "center",
  },
  motivationText: {
    fontSize: 16,
    color: "rgba(0,0,0,0.7)",
    marginBottom: 24,
    textAlign: "center",
    lineHeight: 24,
  },
  motivationButton: {
    backgroundColor: Colors.black,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 28,
    width: "100%",
    alignItems: "center",
  },
  motivationButtonText: {
    color: Colors.white,
    fontWeight: "700",
    fontSize: 18,
  },
});
