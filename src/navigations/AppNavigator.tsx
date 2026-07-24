import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from './RootStack';
import SplashScreen from '../screens/Splash/SpalshScreen';
import HomeScreen from '../screens/Home/HomeScreen';
import ReaderScreen from '../screens/Reader/ReaderScreen';
import ReadingSettingsScreen from '../screens/Reader/ReadingSettingsScreen';

import Screen from '../components/layout/Screen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Reader" component={ReaderScreen} />
        <Stack.Screen name="ReadingSettings" component={ReadingSettingsScreen}/>

    </Stack.Navigator>
    </NavigationContainer>
  );
}