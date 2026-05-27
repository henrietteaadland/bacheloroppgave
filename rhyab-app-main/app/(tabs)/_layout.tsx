// app/(tabs)/_layout.tsx
import { Tabs } from "expo-router";
import CustomTabBar from "../../components/CustomTabBar";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "transparent" },
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen name="hjem" options={{ title: "Hjem" }} />
      <Tabs.Screen name="treningssti" options={{ title: "Treningssti" }} />
      <Tabs.Screen name="minreise" options={{ title: "Min reise" }} />
      <Tabs.Screen name="ressurser" options={{ title: "Ressurser" }} />
      <Tabs.Screen name="profil" options={{ title: "Profil" }} />
    </Tabs>
  );
}
