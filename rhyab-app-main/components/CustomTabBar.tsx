import { Colors } from "@/constants/theme";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Pressable, StyleSheet, Text, View } from "react-native";

const iconMap = {
  hjem: "home",
  treningssti: "directions-run",
  minreise: "trending-up",
  ressurser: "library-books",
  profil: "person",
} as const;

const displayNameMap = {
  hjem: "Hjem",
  treningssti: "Treningssti",
  minreise: "Min reise",
  ressurser: "Ressurser",
  profil: "Profil",
} as const;

export default function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const iconName = iconMap[route.name as keyof typeof iconMap] || "help";

        return (
          <Pressable
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={styles.tab}
          >
            <MaterialIcons
              name={iconName}
              size={24}
              color={isFocused ? Colors.white : Colors.secondary}
            />
            <Text style={[styles.label, isFocused && styles.active]}>
              {displayNameMap[route.name as keyof typeof displayNameMap] ||
                route.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: 70,
    backgroundColor: "#000000",

    // gjør den flytende
    position: "absolute",
    left: 10,
    right: 10,
    bottom: 20,

    borderRadius: 50,
    justifyContent: "space-around",
    alignItems: "center",

    // litt shadow for premium look
    shadowColor: Colors.black,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 10,
  },
  tab: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  label: {
    color: Colors.white,
    opacity: 0.6,
    fontSize: 12,
  },
  active: {
    opacity: 1,
    fontWeight: "600",
  },
});
