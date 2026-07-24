import React from 'react';
import AppNavigator from './src/navigations';
import { ReadingSettingsProvider } from './src/context/ReadingSettingsContext';


export default function App() {

  return (
    <ReadingSettingsProvider>
      <AppNavigator />
    </ReadingSettingsProvider>
    // <AppNavigator />
  );
}