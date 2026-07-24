import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

type Props = {
  currentPage: number;
  totalPages: number;
};

export default function ReaderProgress({
  currentPage,
  totalPages,
}: Props) {
  const percentage =
    totalPages === 0
      ? 0
      : Math.round((currentPage / totalPages) * 100);

  return (
    <View style={styles.container}>
      <View style={styles.track}>
        <View
          style={[
            styles.progress,
            {
              width: `${percentage}%`,
            },
          ]}
        />
      </View>

      <Text style={styles.text}>
        Page {currentPage} of {totalPages}
      </Text>

      <Text style={styles.percent}>
        {percentage}% Completed
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFF',
  },

  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E0E0E0',
    overflow: 'hidden',
  },

  progress: {
    height: 8,
    backgroundColor: '#1565C0',
  },

  text: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: '600',
  },

  percent: {
    marginTop: 2,
    color: '#666',
  },
});