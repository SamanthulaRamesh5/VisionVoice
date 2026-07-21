import React, {useRef,useState} from 'react';
import {StyleSheet, View} from 'react-native';
import Pdf from 'react-native-pdf';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList} from '../../navigations/RootStack';
import ReaderHeader from '../../components/reader/ReaderHeader';
import ReaderToolbar from '../../components/reader/ReaderToolBar';
// import React, {useRef, useState} from 'react';
// import Pdf from 'react-native-pdf';


type Props = {
  route: RouteProp<RootStackParamList, 'Reader'>;
};

export default function ReaderScreen({route}: Props) {
  const {uri, name} = route.params;
const pdfRef = useRef<any>(null);


  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [scale, setScale] = useState(1);

  console.log('Reader URI:', uri);
  console.log('Reader Name:', name);

  return (
    <View style={styles.container}>
      <ReaderHeader title={name} />

    
  <Pdf
    source={{uri}}
    // page={currentPage}
    ref={pdfRef}
    scale={scale}
    style={styles.pdf}
    trustAllCerts={false}
    onLoadComplete={(pages) => {
      setTotalPages(pages);
    }}
    onPageChanged={(page) => {
      setCurrentPage(page);
    }}
    onError={(error) => {
      console.log(error);
    }}
  />

<ReaderToolbar
  currentPage={currentPage}
  totalPages={totalPages}
  onPrevious={() => {
    if (currentPage > 1) {
      pdfRef.current?.setPage(currentPage - 1);
    }
  }}
  onNext={() => {
    if (currentPage < totalPages) {
      pdfRef.current?.setPage(currentPage + 1);
    }
  }}
/>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  pdf: {
    flex: 1,
  },
});