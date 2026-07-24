import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

interface SettingChipProps {
  title: string;
  selected: boolean;
  onPress: () => void;
}

const SettingChip: React.FC<SettingChipProps> = ({
  title,
  selected,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.chip,
        selected && styles.selectedChip,
      ]}>
      <Text
        style={[
          styles.text,
          selected && styles.selectedText,
        ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default SettingChip;

const styles = StyleSheet.create({
  chip: {
    minWidth: 72,
    height: 42,

    paddingHorizontal: 16,

    margin: 6,

    borderRadius: 22,

    justifyContent: 'center',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: '#1976D2',

    backgroundColor: '#FFFFFF',
  },

  selectedChip: {
    backgroundColor: '#1976D2',
  },

  text: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1976D2',
  },

  selectedText: {
    color: '#FFFFFF',
  },
});