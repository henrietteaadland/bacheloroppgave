import { Colors } from "@/constants/theme";
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface BackButtonProps {
  onPress?: () => void;
  size?: number;
}

const BackButton: React.FC<BackButtonProps> = ({ onPress, size = 52 }) => {
  const iconSize = Math.round(size * 0.5);

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText, { fontSize: iconSize }]}>←</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.black,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: Colors.white,
    fontWeight: "bold",
  },
});

export default BackButton;
