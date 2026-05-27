import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface SkipExerciseButtonProps {
  onPress?: () => void;
}

const SkipExerciseButton: React.FC<SkipExerciseButtonProps> = ({ onPress }) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>Hopp Over</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 250,
    height: 40,
    backgroundColor: "rgba(255,255,255,0.14)",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
  },
  buttonText: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 18,
    fontWeight: "700",
  },
});

export default SkipExerciseButton;
