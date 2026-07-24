import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import AppButton from '../common/AppButton';

type Props = {
  title: string;
};

export default function ReaderHeader({title}: Props) {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <AppButton
        title="← Back"
        onPress={() => navigation.goBack()}
      />

      <Text
        numberOfLines={1}
        style={styles.title}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },

  title: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
  },
});