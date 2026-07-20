import React from 'react';
import {Alert} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

import Screen from '../../components/layout/Screen';
import Header from '../../components/layout/Header';
import AppButton from '../../components/common/AppButton';
import DocumentPickerService from '../../services/DocumentPickerService';
import {RootStackParamList} from '../../navigations/RootStack';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();

  const handleOpenDocument = async () => {
    try {
      const document = await DocumentPickerService.pickPdf();

      if (!document) {
        return;
      }

      navigation.navigate('Reader', {
        uri: document.uri,
        name: document.name,
      });
    } catch (error) {
      console.error(error);

      Alert.alert(
        'Error',
        'Unable to open document.',
      );
    }
  };

  return (
    <Screen>
      <Header title="VisionVoice" />

      <AppButton
        title="📄 Open Document"
        onPress={handleOpenDocument}
      />

      <AppButton
        title="📚 Recent Documents"
        onPress={() => {}}
      />

      <AppButton
        title="▶ Continue Reading"
        onPress={() => {}}
      />

      <AppButton
        title="⚙ Settings"
        onPress={() => {}}
      />
    </Screen>
  );
}