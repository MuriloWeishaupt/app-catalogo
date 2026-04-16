import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeStack from "./HomeStack";
import ConfigScreen from "../screens/ConfigScreen/ConfigScreen";

const Tab = createBottomTabNavigator();

export default function HomeTabs({ setIsLogged }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Início") {
            iconName = "home";
          } else if (route.name === "Configurações") {
            iconName = "settings";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },

        tabBarActiveTintColor: "black",
        tabBarInactiveTintColor: "gray",
      })}
    >
      <Tab.Screen name="Início" component={HomeStack} />
      <Tab.Screen name="Configurações">
        {(props) => (
          <ConfigScreen {...props} setIsLogged={setIsLogged} />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}