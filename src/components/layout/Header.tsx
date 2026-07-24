import React from 'react';
import {
  Text,
  StyleSheet,
  View,
} from 'react-native';

import {
  Colors,
  Typography,
  Spacing,
} from '../../theme';

type HeaderProps = {
  title: string;
};

export default function Header({
  title,
}: HeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },

  title: {
    fontSize: Typography.heading,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
});