import { Colors } from "@/constants/theme";
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface PlayVideoButtonProps {
  onPress?: () => void;
}

const PlayVideoButton: React.FC<PlayVideoButtonProps> = ({ onPress }) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>▶</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 60,
    height: 60,
    backgroundColor: Colors.black,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
    borderWidth: 3,
    borderColor: Colors.white,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 24,
    fontWeight: "bold",
  },
});

export default PlayVideoButton;
