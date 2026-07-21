import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

type Props = {
  currentPage: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
};

export default function ReaderToolbar({
  currentPage,
  totalPages,
  onPrevious,
  onNext,
}: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={onPrevious}
        disabled={currentPage === 1}>
        <Text
          style={[
            styles.buttonText,
            currentPage === 1 && styles.disabledText,
          ]}>
          ◀ Prev
        </Text>
      </TouchableOpacity>

      <Text style={styles.pageText}>
        Page {currentPage} / {totalPages}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onNext}
        disabled={currentPage === totalPages}>
        <Text
          style={[
            styles.buttonText,
            currentPage === totalPages && styles.disabledText,
          ]}>
          Next ▶
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 60,
    borderTopWidth: 1,
    borderColor: '#E5E5E5',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
  },

  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },

  disabledText: {
    color: '#B0B0B0',
  },

  pageText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});