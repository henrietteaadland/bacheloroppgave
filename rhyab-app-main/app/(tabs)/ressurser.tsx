import GradientBackground from "@/components/GradientBackground";
import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

export default function ResourcesScreen() {
  return (
    <GradientBackground>
      <View style={styles.container}>
        <Text style={styles.title}>Ressurser</Text>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    color: Colors.white,
    marginBottom: 4,
  },
});
