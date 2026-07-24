import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

type Props = {
  scale: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
};

export default function ReaderControls({
  scale,
  onZoomIn,
  onZoomOut,
}: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={onZoomOut}>
        <Text style={styles.buttonText}>🔍 −</Text>
      </TouchableOpacity>

      <Text style={styles.zoomText}>
        {Math.round(scale * 100)}%
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onZoomIn}>
        <Text style={styles.buttonText}>🔍 +</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 60,
    borderTopWidth: 1,
    borderColor: '#E5E5E5',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },

  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },

  buttonText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007AFF',
  },

  zoomText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    minWidth: 70,
    textAlign: 'center',
  },
});