import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

type Props = {
  isPlaying: boolean;
  isPaused: boolean;

  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
};

export default function ReaderPlaybackControls({
  isPlaying,
  isPaused,
  onPlay,
  onPause,
  onResume,
  onStop,
}: Props) {
  return (
    <View style={styles.container}>

      {!isPlaying && !isPaused && (
        <TouchableOpacity style={styles.button} onPress={onPlay}>
          <Text style={styles.text}>▶ Play</Text>
        </TouchableOpacity>
      )}

      {isPlaying && (
        <TouchableOpacity style={styles.button} onPress={onPause}>
          <Text style={styles.text}>⏸ Pause</Text>
        </TouchableOpacity>
      )}

      {isPaused && (
        <TouchableOpacity style={styles.button} onPress={onResume}>
          <Text style={styles.text}>▶ Resume</Text>
        </TouchableOpacity>
      )}

      {(isPlaying || isPaused) && (
        <TouchableOpacity style={styles.stopButton} onPress={onStop}>
          <Text style={styles.text}>⏹ Stop</Text>
        </TouchableOpacity>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',

    padding: 12,

    backgroundColor: '#F7F7F7',
  },

  button: {
    backgroundColor: '#1565C0',

    paddingHorizontal: 18,
    paddingVertical: 10,

    borderRadius: 8,
  },

  stopButton: {
    backgroundColor: '#D32F2F',

    paddingHorizontal: 18,
    paddingVertical: 10,

    borderRadius: 8,
  },

  text: {
    color: '#FFF',

    fontWeight: '600',

    fontSize: 16,
  },
});