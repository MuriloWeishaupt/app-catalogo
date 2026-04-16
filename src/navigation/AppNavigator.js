import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useState } from "react";

import LoginScreen from "../screens/LoginScreen/LoginScreen";
import HomeTabs from "./HomeTabs";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [isLogged, setIsLogged] = useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        
        {!isLogged ? (
          <Stack.Screen name="Login">
            {(props) => (
              <LoginScreen {...props} setIsLogged={setIsLogged} />
            )}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="HomeTabs">
            {(props) => (
              <HomeTabs {...props} setIsLogged={setIsLogged} />
            )}
          </Stack.Screen>
        )}

      </Stack.Navigator>
    </NavigationContainer>
  );
}