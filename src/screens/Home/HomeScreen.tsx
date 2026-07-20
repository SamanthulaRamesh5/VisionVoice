import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Colors from '../../theme/colors';
import Typography from '../../theme/typography';
import { Radius, Spacing } from '../../theme';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome to VisionVoice</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>📄 Open Document</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>📚 Recent Documents</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>▶ Continue Reading</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>⚙ Settings</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#F4F6F8',
    backgroundColor: Colors.background,
    
    padding: 20,
    justifyContent: 'center',
  },
  heading: {
    // fontSize: 28,
    fontSize: Typography.heading,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 40,
    color: Colors.textPrimary,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 18,
    borderRadius: Radius.md,
    marginBottom: Spacing.md,
  },
  buttonText: {
    color: Colors.white,
    fontSize: Typography.body,
    textAlign: 'center',
    fontWeight: '600',
  },
});