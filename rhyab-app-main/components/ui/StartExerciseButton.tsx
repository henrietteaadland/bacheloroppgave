import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface StartExerciseButtonProps {
  onPress?: () => void;
}

const StartExerciseButton: React.FC<StartExerciseButtonProps> = ({
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <LinearGradient
        colors={["#ffffff", "#f0f0f5"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <Text style={styles.buttonText}>Start Økt</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 339,
    height: 54,
    borderRadius: 27,
    overflow: "hidden",
  },
  gradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 27,
  },
  buttonText: {
    color: "#101828",
    fontSize: 28,
    fontWeight: "bold",
  },
});

export default StartExerciseButton;
