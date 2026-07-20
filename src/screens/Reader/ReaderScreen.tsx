import React from 'react';
import {StyleSheet, View} from 'react-native';
import Pdf from 'react-native-pdf';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList} from '../../navigations/RootStack';

type Props = {
  route: RouteProp<RootStackParamList, 'Reader'>;
};

export default function ReaderScreen({route}: Props) {
  const {uri} = route.params;

  console.log('Reader URI:', uri);

  return (
    <View style={styles.container}>
      <Pdf
        source={{uri}}
        style={styles.pdf}
        trustAllCerts={false}
        onLoadComplete={(pages) => {
          console.log(`Loaded ${pages} pages`);
        }}
        onError={(error) => {
          console.log('PDF Error:', error);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pdf: {
    flex: 1,
  },
});