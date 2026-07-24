import React, { ReactNode } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
} from 'react-native';

import {
  Colors,
  Spacing,
} from '../../theme';

type ScreenProps = {
  children: ReactNode;
};

export default function Screen({
  children,
}: ScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  container: {
    flex: 1,
    padding: Spacing.md,
    backgroundColor: Colors.background,
  },
});