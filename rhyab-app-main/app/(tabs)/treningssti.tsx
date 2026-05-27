// app/(tabs)/treningssti.tsx
import GradientBackground from "@/components/GradientBackground";
import ProgressCircle from "@/components/ProgressCircle";
import { Colors } from "@/constants/theme";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
    Animated,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { PanGestureHandler } from "react-native-gesture-handler";

type Exercise = {
  id: number;
  name: string;
  date: string;
  completed: number;
  total: number;
  estimatedTime: string;
  progress: number;
  icon?: string;
};

// app/(tabs)/treningssti.tsx
export default function TreningsstiScreen(...args: []) {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const animatedY = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!showModal) {
      animatedY.setValue(0);
    }
  }, [showModal, animatedY]);

  const exercises: Exercise[] = [
    {
      id: 1,
      name: "Eksentrisk Styrke",
      date: "17. mai",
      completed: 7,
      total: 7,
      estimatedTime: "30min",
      progress: 100,
      icon: "check",
    },
    {
      id: 2,
      name: "Mobilitet håndledd",
      date: "18. mai",
      completed: 6,
      total: 6,
      estimatedTime: "20min",
      progress: 100,
      icon: "check",
    },
    {
      id: 3,
      name: "Isometrisk ekstensjon",
      date: "",
      completed: 0,
      total: 6,
      estimatedTime: "25min",
      progress: 0,
    },
    {
      id: 4,
      name: "Hovedfokus",
      date: "20. mai",
      completed: 0,
      total: 6,
      estimatedTime: "30min",
      progress: 0,
    },
  ];

  const onPanEvent = (event: any) => {
    const y = Math.max(0, event.nativeEvent.translationY);
    animatedY.setValue(y);
  };

  const onPanEnd = (event: any) => {
    const y = Math.max(0, event.nativeEvent.translationY);
    if (y > 100) {
      setShowModal(false);
      animatedY.setValue(0);
    } else {
      Animated.spring(animatedY, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
    }
  };

  return (
    <GradientBackground>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        <View style={styles.headerSection}>
          <Text style={styles.title}>Treningssti</Text>
          <TouchableOpacity
            onPress={() => router.push("/dagensTrening")}
            activeOpacity={0.8}
          >
            <Text style={styles.subtitle}>Dagens trening →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.circleSection}>
          <Text style={styles.weekLabel}>Uke 1</Text>
          <ProgressCircle
            progress={100}
            strokeColor="#0066ff"
            icon="check-circle"
            valueColor={Colors.black}
          />
        </View>
        <View style={styles.circleSection}>
          <Text style={styles.weekLabel}>Uke 2</Text>
          <ProgressCircle
            progress={60}
            strokeColor="#00dd44"
            icon="trending-up"
            valueColor={Colors.black}
          />
        </View>
        <View style={styles.circleSection}>
          <Text style={styles.weekLabel}>Uke 3 - Aktiv</Text>
          <ProgressCircle
            progress={40}
            strokeColor="#00ddff"
            icon="flash"
            valueColor={Colors.black}
          />
        </View>

        <Modal
          visible={showModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowModal(false)}
        >
          <View style={styles.modalOverlay}>
            <Pressable
              style={{ flex: 1 }}
              onPress={() => setShowModal(false)}
            />
            <PanGestureHandler onGestureEvent={onPanEvent} onEnded={onPanEnd}>
              <Animated.View
                style={[
                  styles.modalContent,
                  { transform: [{ translateY: animatedY }] },
                ]}
              >
                <View style={styles.dragHandle} />
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Uke 3 - Tennisalbue</Text>
                  <Pressable onPress={() => setShowModal(false)}>
                    <Text style={styles.closeButton}>✕</Text>
                  </Pressable>
                </View>

                <ScrollView
                  style={styles.exerciseList}
                  contentContainerStyle={styles.exerciseListContent}
                >
                  {exercises.map((exercise, index) => (
                    <View key={exercise.id} style={styles.exerciseItem}>
                      <View style={styles.exerciseLabelRow}>
                        <Text style={styles.exerciseLabel}>
                          Økt {index + 1}
                        </Text>
                      </View>
                      <View style={styles.exerciseContent}>
                        <View style={styles.exerciseCircle}>
                          <ProgressCircle
                            progress={exercise.progress}
                            icon={exercise.icon}
                            valueText={
                              exercise.name === "Hovedfokus"
                                ? "Kommende\nøkt"
                                : undefined
                            }
                            valueFontSize={
                              exercise.name === "Hovedfokus" ? 12 : undefined
                            }
                            valueLineHeight={
                              exercise.name === "Hovedfokus" ? 15 : undefined
                            }
                            valueColor={Colors.black}
                            size={100}
                          />
                        </View>
                        <View style={styles.exerciseDetails}>
                          <Text style={styles.exerciseName}>
                            {exercise.name}
                          </Text>
                          {exercise.date ? (
                            <Text style={styles.exerciseDate}>
                              {exercise.date}
                            </Text>
                          ) : null}
                          <Text style={styles.exerciseStats}>
                            {exercise.completed}/{exercise.total} øvelser
                            fullført
                          </Text>
                          <Text style={styles.exerciseTime}>
                            est. {exercise.estimatedTime}
                          </Text>
                        </View>
                        {exercise.progress === 0 &&
                          exercise.name !== "Hovedfokus" && (
                            <TouchableOpacity
                              onPress={() => {
                                setShowModal(false);
                                router.push("/dagensTrening");
                              }}
                              activeOpacity={0.7}
                            >
                              <Text style={styles.dagensTrening}>
                                Dagens trening →
                              </Text>
                            </TouchableOpacity>
                          )}
                      </View>
                      {index < exercises.length - 1 && (
                        <View style={styles.divider} />
                      )}
                    </View>
                  ))}
                </ScrollView>
              </Animated.View>
            </PanGestureHandler>
          </View>
        </Modal>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingTop: 80,
    alignItems: "center",
    paddingBottom: 40,
  },
  headerSection: {
    alignSelf: "flex-start",
    marginBottom: 36,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.white,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "600",
    color: Colors.white,
    opacity: 0.85,
  },
  circleSection: {
    alignItems: "center",
    marginBottom: 40,
  },
  weekLabel: {
    fontSize: 22,
    color: Colors.white,
    marginBottom: 4,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: "82%",
    minHeight: 420,
    width: "100%",
    paddingTop: 20,
    paddingBottom: 24,
    paddingHorizontal: 0,
    overflow: "hidden",
  },
  dragHandle: {
    alignSelf: "center",
    width: 56,
    height: 6,
    borderRadius: 6,
    backgroundColor: Colors.secondary,
    marginBottom: 10,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.secondary,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.black,
  },
  closeButton: {
    fontSize: 28,
    color: Colors.black,
    fontWeight: "600",
  },
  exerciseList: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  exerciseListContent: {
    paddingBottom: 18,
  },
  exerciseItem: {
    paddingVertical: 10,
  },
  exerciseLabelRow: {
    marginBottom: 8,
  },
  exerciseLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.black,
  },
  exerciseContent: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.secondary,
    borderRadius: 16,
    padding: 12,
    gap: 12,
  },
  exerciseCircle: {
    width: 80,
    alignItems: "center",
  },
  exerciseDetails: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.black,
    marginBottom: 4,
  },
  exerciseDate: {
    fontSize: 14,
    color: Colors.black,
    marginBottom: 3,
  },
  exerciseStats: {
    fontSize: 13,
    color: Colors.black,
    marginBottom: 2,
  },
  exerciseTime: {
    fontSize: 13,
    color: Colors.black,
  },
  dagensTrening: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: "700",
    color: Colors.black,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.secondary,
    marginVertical: 4,
  },
});
