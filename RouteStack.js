/*
* File: RouteStack.js
* Author: Kövesdi Ákos
* Copyright: 2026, Kövesdi Ákos
* Group: Szoft II-N
* Date: 2026-04-08
* Github: https://github.com/Akreez/
* Licenc: MIT
*/
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import RhombusScreen from "./screens/RhombusScreen";
import HomeScreen from "./screens/HomeScreen";
import AboutScreen from "./screens/AboutScreen";

const Stack = createNativeStackNavigator();

const RouteStack = () => {
  return (
    <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Rhombus" component={RhombusScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
    </Stack.Navigator>
  )
}

export default RouteStack
