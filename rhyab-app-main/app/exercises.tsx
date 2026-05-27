import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type Exercise = {
  name: string;
  repetitions: string;
  sets: string;
  time: string;
  frequency: string;
  equipment: string;
  difficulty: "Easy" | "Moderat" | "Hard" | "Advanced";
  area: "Knee" | "Hip" | "Shoulder" | "Nakke";
  description: string;
};

const EXERCISES: Exercise[] = [
  {
    name: "Clamshells (side-lying)",
    repetitions: "15-20",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "None / resistance band / weight plate / dumbbell",
    difficulty: "Easy",
    area: "Knee",
    description:
      "Lie on side, knees bent 90 degrees, feet together. Keep feet touching and lift top knee like opening a clamshell.",
  },
  {
    name: "Side-lying hip abduction",
    repetitions: "15-20",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "None / resistance band / dumbbell",
    difficulty: "Easy",
    area: "Knee",
    description:
      "Lie on side with straight legs. Lift top leg up and lower slowly with control.",
  },
  {
    name: "Quadruped hip extension",
    repetitions: "12-20",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "None / resistance band / cable",
    difficulty: "Easy",
    area: "Knee",
    description:
      "In tabletop, keep back flat and lift one foot back while squeezing glute. Lower without arching.",
  },
  {
    name: "Standing hip abduction",
    repetitions: "15-20",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Chair / resistance band / dumbbell",
    difficulty: "Easy",
    area: "Knee",
    description:
      "Stand and hold support. Lift one leg straight out to side, keep toes forward, lower slowly.",
  },
  {
    name: "Quad sets",
    repetitions: "15-20",
    sets: "3",
    time: "5 sec hold",
    frequency: "",
    equipment: "None / towel under knee / band",
    difficulty: "Easy",
    area: "Knee",
    description:
      "Sit or lie with leg straight. Tighten thigh, push knee down, hold briefly, then relax.",
  },
  {
    name: "Straight leg raises",
    repetitions: "12-20",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "None / ankle weights / band",
    difficulty: "Easy",
    area: "Knee",
    description:
      "Lie on back, one knee bent. Tighten straight leg and lift around 12 inches, then lower slowly.",
  },
  {
    name: "Short-arc quads",
    repetitions: "15-20",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Towel / roller / band",
    difficulty: "Easy",
    area: "Knee",
    description:
      "Place towel under knee and straighten knee against towel. Hold at top before lowering.",
  },
  {
    name: "Wall slides",
    repetitions: "10-15",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Wall",
    difficulty: "Easy",
    area: "Knee",
    description:
      "Stand with back to wall and slide down within pain-free range, then return up.",
  },
  {
    name: "IT band stretch",
    repetitions: "",
    sets: "3",
    time: "30 sec",
    frequency: "2x daily",
    equipment: "None",
    difficulty: "Easy",
    area: "Knee",
    description:
      "Cross one leg behind and lean away from top hip until stretch on outer thigh.",
  },
  {
    name: "Quadriceps stretch (standing)",
    repetitions: "",
    sets: "3",
    time: "30 sec",
    frequency: "",
    equipment: "Chair support",
    difficulty: "Easy",
    area: "Knee",
    description:
      "Stand, pull heel toward glute, keep knees together and torso upright.",
  },
  {
    name: "Hip flexor stretch (kneeling lunge)",
    repetitions: "",
    sets: "3",
    time: "30 sec",
    frequency: "",
    equipment: "None",
    difficulty: "Easy",
    area: "Knee",
    description:
      "In half-kneeling position, move hips forward to stretch front of hip.",
  },
  {
    name: "Hamstring stretch (supine)",
    repetitions: "",
    sets: "3",
    time: "30 sec",
    frequency: "",
    equipment: "Towel / belt",
    difficulty: "Easy",
    area: "Knee",
    description:
      "Lie on back and lift one leg, pulling gently until stretch in back thigh.",
  },
  {
    name: "Side plank with hip abduction",
    repetitions: "8-12",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "None / band",
    difficulty: "Moderat",
    area: "Knee",
    description:
      "Hold side plank and lift top leg while keeping body in straight line.",
  },
  {
    name: "Bulgarian split squats",
    repetitions: "10-15",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Bench / dumbbells",
    difficulty: "Moderat",
    area: "Knee",
    description:
      "Rear foot elevated, lower with control and drive back up through front leg.",
  },
  {
    name: "Mini squats 0-60 degrees",
    repetitions: "15-20",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Bodyweight / dumbbell / barbell",
    difficulty: "Moderat",
    area: "Knee",
    description:
      "Perform shallow squat while keeping knees over toes and chest up.",
  },
  {
    name: "Step-downs (4-inch step)",
    repetitions: "10-15",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Step / dumbbells",
    difficulty: "Moderat",
    area: "Knee",
    description:
      "Lower opposite heel toward floor with control, then push back up.",
  },
  {
    name: "Leg press 0-60 degrees",
    repetitions: "12-15",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Leg press machine",
    difficulty: "Moderat",
    area: "Knee",
    description: "Push platform in controlled partial range and lower slowly.",
  },
  {
    name: "Terminal knee extension",
    repetitions: "15-20",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Resistance band",
    difficulty: "Moderat",
    area: "Knee",
    description:
      "Start with slight knee bend and straighten fully against resistance.",
  },
  {
    name: "Sit-to-stand",
    repetitions: "15-20",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Chair",
    difficulty: "Moderat",
    area: "Knee",
    description:
      "Stand up from chair without using hands and sit back down slowly.",
  },
  {
    name: "Single-leg mini squats",
    repetitions: "10-15",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Bodyweight / support",
    difficulty: "Moderat",
    area: "Knee",
    description: "On one leg, perform shallow squat with control and balance.",
  },
  {
    name: "Cycling",
    repetitions: "",
    sets: "",
    time: "20-30 min",
    frequency: "4-5x per week",
    equipment: "Stationary bike",
    difficulty: "Moderat",
    area: "Knee",
    description: "Low resistance smooth pedaling in pain-free range.",
  },
  {
    name: "Single-leg squats (partial depth)",
    repetitions: "8-10",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Bodyweight / box support",
    difficulty: "Hard",
    area: "Knee",
    description: "Perform controlled single-leg squat to partial depth.",
  },
  {
    name: "Hip thrusts",
    repetitions: "12-15",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Bench / barbell",
    difficulty: "Hard",
    area: "Knee",
    description: "Drive hips upward and squeeze glutes at top.",
  },
  {
    name: "Step-ups with weight",
    repetitions: "10-15",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Step / dumbbells",
    difficulty: "Hard",
    area: "Knee",
    description: "Step onto box with loaded hands, control step down.",
  },
  {
    name: "Box jumps",
    repetitions: "8-10",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Jumping box",
    difficulty: "Hard",
    area: "Knee",
    description: "Jump onto low box and land softly before stepping down.",
  },
  {
    name: "Single-leg hops",
    repetitions: "10-15",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "None",
    difficulty: "Hard",
    area: "Knee",
    description: "Hop forward/lateral on one foot with controlled landing.",
  },
  {
    name: "Monster walks",
    repetitions: "10 steps each direction",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Heavy resistance band",
    difficulty: "Moderat",
    area: "Knee",
    description:
      "Band around ankles, walk laterally in semi-squat maintaining tension.",
  },
  {
    name: "Single-leg Romanian deadlift",
    repetitions: "10 each leg",
    sets: "3",
    time: "",
    frequency: "",
    equipment: "Bodyweight / dumbbell",
    difficulty: "Moderat",
    area: "Knee",
    description:
      "Hinge at hips on one leg, keep spine neutral, return controlled.",
  },
  {
    name: "Isometric hip flexion (seated)",
    repetitions: "",
    sets: "4-5",
    time: "45 sec",
    frequency: "2x daily",
    equipment: "None / towel",
    difficulty: "Easy",
    area: "Hip",
    description:
      "Sit tall with knee at 90 degrees and press against resistance without moving.",
  },
  {
    name: "Wall march hold",
    repetitions: "",
    sets: "4-5",
    time: "45 sec",
    frequency: "1-2x daily",
    equipment: "Wall",
    difficulty: "Easy",
    area: "Hip",
    description: "Face wall, lift one knee and hold stable marching position.",
  },
  {
    name: "Thomas stretch",
    repetitions: "",
    sets: "2-3",
    time: "30 sec",
    frequency: "",
    equipment: "Table/bed",
    difficulty: "Easy",
    area: "Hip",
    description:
      "Lie at table edge, pull one knee in while opposite leg hangs to stretch hip flexor.",
  },
  {
    name: "Seated hip flexion",
    repetitions: "12-15",
    sets: "2-3",
    time: "",
    frequency: "",
    equipment: "None / band",
    difficulty: "Moderat",
    area: "Hip",
    description:
      "Lift knee toward chest while sitting tall, lower with control.",
  },
  {
    name: "Standing resisted marches",
    repetitions: "12-15",
    sets: "2-3",
    time: "",
    frequency: "",
    equipment: "Band / cable",
    difficulty: "Moderat",
    area: "Hip",
    description:
      "March in place against resistance while maintaining stable trunk.",
  },
  {
    name: "Eccentric hip flexor lowering",
    repetitions: "10-15",
    sets: "2-3",
    time: "3 sec",
    frequency: "",
    equipment: "Ankle weight / band",
    difficulty: "Moderat",
    area: "Hip",
    description: "Lift knee high and lower slowly over 3-5 seconds.",
  },
  {
    name: "Glute bridges (double-leg)",
    repetitions: "12-15",
    sets: "2-3",
    time: "",
    frequency: "",
    equipment: "Bodyweight / band / weight",
    difficulty: "Moderat",
    area: "Hip",
    description: "Lie on back and lift hips by squeezing glutes.",
  },
  {
    name: "Prone hip extension",
    repetitions: "12-15",
    sets: "2-3",
    time: "",
    frequency: "",
    equipment: "None / band",
    difficulty: "Moderat",
    area: "Hip",
    description: "From prone, lift one leg straight by activating glute.",
  },
  {
    name: "Dead bugs",
    repetitions: "10-15",
    sets: "2-3",
    time: "",
    frequency: "",
    equipment: "None",
    difficulty: "Moderat",
    area: "Hip",
    description: "Lower opposite arm and leg while keeping lower back stable.",
  },
  {
    name: "Bird dogs",
    repetitions: "10-15",
    sets: "2-3",
    time: "",
    frequency: "",
    equipment: "None",
    difficulty: "Moderat",
    area: "Hip",
    description:
      "In quadruped, extend opposite arm and leg without trunk movement.",
  },
  {
    name: "Pallof press",
    repetitions: "12-15",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "Band / cable",
    difficulty: "Moderat",
    area: "Hip",
    description: "Press resistance straight forward while resisting rotation.",
  },
  {
    name: "Hip thrusts (slow)",
    repetitions: "8-12",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "Bench / barbell",
    difficulty: "Advanced",
    area: "Hip",
    description: "Explosive up and slow lower with strong glute squeeze.",
  },
  {
    name: "Walking lunges",
    repetitions: "8-12",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "Bodyweight / dumbbells",
    difficulty: "Advanced",
    area: "Hip",
    description:
      "Alternate lunges while moving forward with controlled alignment.",
  },
  {
    name: "Deadlifts",
    repetitions: "8-12",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "Barbell / dumbbells",
    difficulty: "Advanced",
    area: "Hip",
    description: "Hip hinge lift keeping back neutral and bar close to legs.",
  },
  {
    name: "Pendulum exercises",
    repetitions: "10 circles each direction",
    sets: "",
    time: "",
    frequency: "3x daily",
    equipment: "None",
    difficulty: "Easy",
    area: "Shoulder",
    description:
      "Lean forward and let arm hang, perform small relaxed circles.",
  },
  {
    name: "Rope and pulley",
    repetitions: "10-15",
    sets: "2-3",
    time: "",
    frequency: "",
    equipment: "Pulley",
    difficulty: "Easy",
    area: "Shoulder",
    description: "Use healthy arm to assist sore arm upward via pulley.",
  },
  {
    name: "Sleeper stretch",
    repetitions: "",
    sets: "3",
    time: "30 sec",
    frequency: "",
    equipment: "None",
    difficulty: "Easy",
    area: "Shoulder",
    description:
      "Lie on affected side and gently rotate forearm down for posterior stretch.",
  },
  {
    name: "Scapular setting",
    repetitions: "12-15",
    sets: "3-4",
    time: "10 sec",
    frequency: "",
    equipment: "None",
    difficulty: "Easy",
    area: "Shoulder",
    description:
      "Gently retract and depress shoulder blades without shrugging.",
  },
  {
    name: "Prone Y raises",
    repetitions: "10-15",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "No weight / dumbbell",
    difficulty: "Easy",
    area: "Shoulder",
    description:
      "Lie prone with arms in Y and raise with shoulder blade control.",
  },
  {
    name: "Prone T raises",
    repetitions: "10-15",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "No weight / dumbbell",
    difficulty: "Easy",
    area: "Shoulder",
    description: "Lie prone with arms in T and lift slowly.",
  },
  {
    name: "External rotation (0 degree abduction)",
    repetitions: "15-20",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "Band / dumbbell / cable",
    difficulty: "Moderat",
    area: "Shoulder",
    description: "Elbow tucked at side, rotate forearm outward with control.",
  },
  {
    name: "Internal rotation (0 degree abduction)",
    repetitions: "15-20",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "Band / cable",
    difficulty: "Moderat",
    area: "Shoulder",
    description: "Elbow tucked at side, rotate forearm inward with control.",
  },
  {
    name: "Side-lying external rotation",
    repetitions: "12-15",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "Dumbbell / band",
    difficulty: "Moderat",
    area: "Shoulder",
    description: "Lie on opposite side and rotate forearm up slowly.",
  },
  {
    name: "Scaption",
    repetitions: "12-15",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "Dumbbell / band / cable",
    difficulty: "Moderat",
    area: "Shoulder",
    description: "Raise arm in scapular plane to shoulder height with control.",
  },
  {
    name: "Wall push-ups",
    repetitions: "12-15",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "Wall",
    difficulty: "Moderat",
    area: "Shoulder",
    description:
      "Perform push-ups against wall with extra scapular push at top.",
  },
  {
    name: "Military press",
    repetitions: "10-12",
    sets: "2-4",
    time: "",
    frequency: "",
    equipment: "Dumbbell / barbell",
    difficulty: "Advanced",
    area: "Shoulder",
    description: "Press load overhead with good shoulder alignment.",
  },
  {
    name: "Push-ups standard",
    repetitions: "15-20",
    sets: "2-4",
    time: "",
    frequency: "",
    equipment: "Bodyweight",
    difficulty: "Advanced",
    area: "Shoulder",
    description: "Full push-ups with protraction at top.",
  },
  {
    name: "Medicine ball chest pass",
    repetitions: "10-15",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "Medicine ball",
    difficulty: "Advanced",
    area: "Shoulder",
    description: "Explosive chest throw against wall or to partner.",
  },
  {
    name: "PNF diagonals (D2 flexion)",
    repetitions: "10-15",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "Band / cable",
    difficulty: "Advanced",
    area: "Shoulder",
    description: "Move arm diagonally up and out in coordinated pattern.",
  },
  {
    name: "Lateral raises",
    repetitions: "12-15",
    sets: "3-4",
    time: "",
    frequency: "",
    equipment: "Dumbbell / band / cable",
    difficulty: "Advanced",
    area: "Shoulder",
    description:
      "Raise arms out to sides up to shoulder level and lower slowly.",
  },
  {
    name: "Cervical flexion",
    repetitions: "10-20",
    sets: "3-4",
    time: "",
    frequency: "3x daily",
    equipment: "None",
    difficulty: "Easy",
    area: "Nakke",
    description: "Gently bend chin toward chest in pain-free range.",
  },
  {
    name: "Cervical extension",
    repetitions: "10-20",
    sets: "3-4",
    time: "",
    frequency: "3x daily",
    equipment: "None",
    difficulty: "Easy",
    area: "Nakke",
    description: "Look upward gently in pain-free range.",
  },
  {
    name: "Cervical rotation",
    repetitions: "10-20",
    sets: "3-4",
    time: "",
    frequency: "3x daily",
    equipment: "None",
    difficulty: "Easy",
    area: "Nakke",
    description: "Turn head side-to-side with relaxed shoulders.",
  },
  {
    name: "Cervical lateral flexion",
    repetitions: "10-20",
    sets: "3-4",
    time: "",
    frequency: "3x daily",
    equipment: "None",
    difficulty: "Easy",
    area: "Nakke",
    description: "Tilt ear toward shoulder on each side.",
  },
  {
    name: "Chin tucks",
    repetitions: "10-20",
    sets: "3-4",
    time: "",
    frequency: "3x daily",
    equipment: "None",
    difficulty: "Easy",
    area: "Nakke",
    description: "Draw chin backward to align neck without looking down.",
  },
  {
    name: "Upper trapezius stretch",
    repetitions: "",
    sets: "3-4",
    time: "30 sec",
    frequency: "2x daily",
    equipment: "None",
    difficulty: "Easy",
    area: "Nakke",
    description:
      "Gently pull head to side to stretch upper shoulder/neck region.",
  },
  {
    name: "Levator scapulae stretch",
    repetitions: "",
    sets: "3-4",
    time: "30 sec",
    frequency: "2x daily",
    equipment: "None",
    difficulty: "Easy",
    area: "Nakke",
    description:
      "Rotate head 45 degrees then look down to stretch posterior neck.",
  },
  {
    name: "Cervical isometric flexion",
    repetitions: "10-15",
    sets: "3-4",
    time: "10 sec",
    frequency: "",
    equipment: "Hand resistance",
    difficulty: "Moderat",
    area: "Nakke",
    description: "Press forehead into hand without actual neck movement.",
  },
  {
    name: "Cervical isometric extension",
    repetitions: "10-15",
    sets: "3-4",
    time: "10 sec",
    frequency: "",
    equipment: "Hand resistance",
    difficulty: "Moderat",
    area: "Nakke",
    description: "Press back of head into hand and hold.",
  },
];

const EQUIPMENT_FILTERS = [
  "All Equipment",
  "None",
  "Band",
  "Weights",
  "Machine",
  "Box/Step",
] as const;

const MUSCLE_FILTERS = [
  "All Muscles",
  "Knee",
  "Hip",
  "Shoulder",
  "Nakke",
] as const;

function buildHowToSteps(exercise: Exercise): string[] {
  const baseSetupByArea: Record<Exercise["area"], string> = {
    Knee: "Start in a stable position and keep knee alignment over toes throughout the movement.",
    Hip: "Set your pelvis neutral, brace your core lightly, and keep movement controlled from the hip.",
    Shoulder:
      "Set shoulder blades down and back, keep neck relaxed, and move in a smooth pain-free arc.",
    Nakke:
      "Sit or stand tall with relaxed shoulders and perform the movement slowly without forcing range.",
  };

  const detailParts = exercise.description
    .split(".")
    .map((part) => part.trim())
    .filter(Boolean);

  const steps: string[] = [];
  steps.push(baseSetupByArea[exercise.area]);

  if (detailParts.length > 0) {
    steps.push(...detailParts.map((part) => `${part}.`));
  }

  if (exercise.repetitions || exercise.sets || exercise.time) {
    const doseParts = [
      exercise.repetitions ? `reps: ${exercise.repetitions}` : null,
      exercise.sets ? `sets: ${exercise.sets}` : null,
      exercise.time ? `time: ${exercise.time}` : null,
    ].filter(Boolean);

    steps.push(`Follow the programmed dose (${doseParts.join(", ")}).`);
  }

  if (exercise.frequency) {
    steps.push(`Frequency: ${exercise.frequency}.`);
  }

  steps.push(
    "Keep pain at a manageable level and stop or regress if symptoms increase sharply.",
  );

  return steps;
}

export default function ExercisesScreen() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedEquipment, setSelectedEquipment] =
    useState<(typeof EQUIPMENT_FILTERS)[number]>("All Equipment");
  const [selectedMuscle, setSelectedMuscle] =
    useState<(typeof MUSCLE_FILTERS)[number]>("All Muscles");
  const [selectorMode, setSelectorMode] = useState<
    "equipment" | "muscle" | null
  >(null);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(
    null,
  );
  const [detailTab, setDetailTab] = useState<"oversikt" | "beskrivelse">(
    "oversikt",
  );

  const filteredExercises = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return EXERCISES.filter((exercise) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        exercise.name.toLowerCase().includes(normalizedQuery) ||
        exercise.description.toLowerCase().includes(normalizedQuery);

      const matchesMuscle =
        selectedMuscle === "All Muscles" || exercise.area === selectedMuscle;

      const eq = exercise.equipment.toLowerCase();
      const matchesEquipment =
        selectedEquipment === "All Equipment" ||
        (selectedEquipment === "None" && eq.includes("none")) ||
        (selectedEquipment === "Band" && eq.includes("band")) ||
        (selectedEquipment === "Weights" &&
          (eq.includes("dumbbell") ||
            eq.includes("barbell") ||
            eq.includes("weight"))) ||
        (selectedEquipment === "Machine" &&
          (eq.includes("machine") ||
            eq.includes("cable") ||
            eq.includes("pulley"))) ||
        (selectedEquipment === "Box/Step" &&
          (eq.includes("box") || eq.includes("step") || eq.includes("bench")));

      return matchesQuery && matchesMuscle && matchesEquipment;
    });
  }, [query, selectedEquipment, selectedMuscle]);

  const selectorOptions =
    selectorMode === "equipment" ? EQUIPMENT_FILTERS : MUSCLE_FILTERS;

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={30} color="#101828" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Exercises</Text>
        <TouchableOpacity>
          <Text style={styles.createText}>Create</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchWrap}>
        <MaterialCommunityIcons name="magnify" size={34} color="#8b919b" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search exercise"
          placeholderTextColor="#a3a9b3"
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <View style={styles.filterRow}>
        <TouchableOpacity
          style={styles.filterBtn}
          onPress={() => setSelectorMode("equipment")}
        >
          <Text style={styles.filterBtnText}>{selectedEquipment}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.filterBtn}
          onPress={() => setSelectorMode("muscle")}
        >
          <Text style={styles.filterBtnText}>{selectedMuscle}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {filteredExercises.map((exercise) => (
          <TouchableOpacity
            key={`${exercise.name}-${exercise.area}`}
            style={styles.itemRow}
            onPress={() => setSelectedExercise(exercise)}
          >
            <View style={styles.itemLeftIcon}>
              <MaterialCommunityIcons
                name="dumbbell"
                size={24}
                color="#6b7280"
              />
            </View>

            <View style={styles.itemTextWrap}>
              <Text style={styles.itemName}>{exercise.name}</Text>
              <Text style={styles.itemMuscle}>{exercise.area}</Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={30}
              color="#8b919b"
            />
          </TouchableOpacity>
        ))}

        {filteredExercises.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              Ingen ovelser matcher filteret.
            </Text>
          </View>
        ) : null}
      </ScrollView>

      <Modal
        visible={selectorMode !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectorMode(null)}
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setSelectorMode(null)}
        >
          <View style={styles.sheet}>
            {selectorOptions.map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.sheetItem}
                onPress={() => {
                  if (selectorMode === "equipment") {
                    setSelectedEquipment(
                      option as (typeof EQUIPMENT_FILTERS)[number],
                    );
                  } else {
                    setSelectedMuscle(
                      option as (typeof MUSCLE_FILTERS)[number],
                    );
                  }
                  setSelectorMode(null);
                }}
              >
                <Text style={styles.sheetItemText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal
        visible={selectedExercise !== null}
        animationType="slide"
        onRequestClose={() => setSelectedExercise(null)}
      >
        <View style={styles.detailScreen}>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => {
                setSelectedExercise(null);
                setDetailTab("oversikt");
              }}
            >
              <MaterialCommunityIcons
                name="arrow-left"
                size={30}
                color="#101828"
              />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Exercise</Text>
            <View style={{ width: 44 }} />
          </View>

          {selectedExercise ? (
            <>
              <Text style={styles.detailName}>{selectedExercise.name}</Text>
              <Text style={styles.detailArea}>{selectedExercise.area}</Text>

              {/* Tab buttons */}
              <View style={styles.tabRow}>
                <TouchableOpacity
                  style={[
                    styles.tabBtn,
                    detailTab === "oversikt" && styles.tabBtnActive,
                  ]}
                  onPress={() => setDetailTab("oversikt")}
                >
                  <Text
                    style={[
                      styles.tabBtnText,
                      detailTab === "oversikt" && styles.tabBtnTextActive,
                    ]}
                  >
                    Oversikt
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.tabBtn,
                    detailTab === "beskrivelse" && styles.tabBtnActive,
                  ]}
                  onPress={() => setDetailTab("beskrivelse")}
                >
                  <Text
                    style={[
                      styles.tabBtnText,
                      detailTab === "beskrivelse" && styles.tabBtnTextActive,
                    ]}
                  >
                    Beskrivelse
                  </Text>
                </TouchableOpacity>
              </View>

              {detailTab === "oversikt" ? (
                <ScrollView contentContainerStyle={styles.detailBody}>
                  <View style={styles.detailCard}>
                    <DetailRow
                      label="Repetitions"
                      value={selectedExercise.repetitions || "-"}
                    />
                    <DetailRow
                      label="Sets"
                      value={selectedExercise.sets || "-"}
                    />
                    <DetailRow
                      label="Time"
                      value={selectedExercise.time || "-"}
                    />
                    <DetailRow
                      label="Frequency"
                      value={selectedExercise.frequency || "-"}
                    />
                    <DetailRow
                      label="Equipment"
                      value={selectedExercise.equipment || "-"}
                    />
                    <DetailRow
                      label="Difficulty"
                      value={selectedExercise.difficulty}
                    />
                  </View>
                </ScrollView>
              ) : (
                <ScrollView contentContainerStyle={styles.detailBody}>
                  <Text style={styles.detailSectionTitle}>Description</Text>
                  <Text style={styles.detailDescription}>
                    {selectedExercise.description}
                  </Text>

                  <Text style={styles.detailSectionTitle}>How to</Text>
                  <View style={styles.howToList}>
                    {buildHowToSteps(selectedExercise).map((step, index) => (
                      <View
                        key={`${selectedExercise.name}-step-${index}`}
                        style={styles.howToRow}
                      >
                        <Text style={styles.howToIndex}>{index + 1}.</Text>
                        <Text style={styles.howToText}>{step}</Text>
                      </View>
                    ))}
                  </View>
                </ScrollView>
              )}
            </>
          ) : null}
        </View>
      </Modal>
    </View>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailRowLabel}>{label}</Text>
      <Text style={styles.detailRowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    paddingTop: 54,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#101828",
  },
  createText: {
    fontSize: 20,
    color: "#1782f0",
    fontWeight: "500",
  },
  searchWrap: {
    height: 64,
    borderRadius: 16,
    backgroundColor: "#e5e7eb",
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: 16,
    marginBottom: 14,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 18,
    color: "#111827",
  },
  filterRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 10,
  },
  filterBtn: {
    flex: 1,
    height: 58,
    borderRadius: 14,
    backgroundColor: "#e5e7eb",
    justifyContent: "center",
    alignItems: "center",
  },
  filterBtnText: {
    fontSize: 18,
    color: "#101828",
    fontWeight: "500",
  },
  itemRow: {
    minHeight: 100,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  itemLeftIcon: {
    width: 52,
    alignItems: "center",
  },
  itemTextWrap: {
    flex: 1,
    marginLeft: 8,
    marginRight: 8,
  },
  itemName: {
    fontSize: 18,
    color: "#101828",
    fontWeight: "500",
  },
  itemMuscle: {
    marginTop: 4,
    fontSize: 19,
    color: "#7b828d",
  },
  emptyState: {
    paddingVertical: 40,
    alignItems: "center",
  },
  emptyStateText: {
    color: "#6b7280",
    fontSize: 16,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 24,
    paddingTop: 10,
  },
  sheetItem: {
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f2f4",
  },
  sheetItemText: {
    fontSize: 18,
    color: "#111827",
  },
  detailScreen: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    paddingTop: 54,
    paddingHorizontal: 16,
  },
  detailBody: {
    paddingBottom: 40,
  },
  detailName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#101828",
    marginTop: 8,
    marginHorizontal: 16,
  },
  detailArea: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6b7280",
    marginBottom: 14,
    marginHorizontal: 16,
  },
  tabRow: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: "#e5e7eb",
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  tabBtnActive: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  tabBtnText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#6b7280",
  },
  tabBtnTextActive: {
    color: "#101828",
  },
  detailCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#f1f2f4",
    paddingVertical: 12,
    gap: 8,
  },
  detailRowLabel: {
    color: "#6b7280",
    fontSize: 14,
  },
  detailRowValue: {
    flex: 1,
    textAlign: "right",
    color: "#101828",
    fontSize: 14,
    fontWeight: "600",
  },
  detailSectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#101828",
    marginBottom: 8,
  },
  detailDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: "#374151",
    marginBottom: 14,
  },
  howToList: {
    gap: 10,
    paddingBottom: 20,
  },
  howToRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  howToIndex: {
    width: 22,
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  howToText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: "#111827",
  },
});
