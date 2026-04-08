/*
* File: App.js
* Author: Kövesdi Ákos
* Copyright: 2026, Kövesdi Ákos
* Group: Szoft II-N
* Date: 2026-04-08
* Github: https://github.com/Akreez/
* Licenc: MIT
*/
import { NavigationContainer } from '@react-navigation/native';
import RouteStack from './RouteStack';

export default function App() {
  return (
    <NavigationContainer>
        <RouteStack />
    </NavigationContainer>
  );
}

