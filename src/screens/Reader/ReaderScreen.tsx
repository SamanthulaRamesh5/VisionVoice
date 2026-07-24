import React, {useState,} from 'react';
import {StyleSheet, View,TouchableOpacity, Text  } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import Pdf from 'react-native-pdf';
import {RouteProp} from '@react-navigation/native';

import {RootStackParamList} from '../../navigations/RootStack';

import ReaderHeader from '../../components/reader/ReaderHeader';
import ReaderToolbar from '../../components/reader/ReaderToolBar';
import ReaderControls from '../../components/reader/ReaderControls';
import ReaderPlaybackControls from '../../components/reader/ReaderPalyBackControls';
import ReaderProgress from '../../components/reader/ReaderProgress';
import {usePdfReader} from '../../hooks/usePdfReader';
import { useReadingSettings } from '../../hooks/useReadingSettings';

// const { settings } = useReadingSettings();

// console.log(settings.speechRate);

type Props = {
  route: RouteProp<RootStackParamList, 'Reader'>;
};

export default function ReaderScreen({route}: Props) {
  const navigation = useNavigation();
  const {uri, name} = route.params;

  // const pdfRef = useRef<any>(null);

  // const [currentPage, setCurrentPage] = useState(1);
  // const [totalPages, setTotalPages] = useState(0);
  const [scale, setScale] = useState(1);

  // const [pages, setPages] = useState<string[]>([]);
  // const [loadingText, setLoadingText] = useState(true);

  // const [isPlaying, setIsPlaying] = useState(false);
  // const [isPaused, setIsPaused] = useState(false);
  // const [isLoading, setIsLoading] = useState(false);
 const {
  pdfRef,
  currentPage,
  totalPages,
  setCurrentPage,
  setTotalPages,
  nextPage,
  previousPage,
  isPlaying,
  isPaused,
  play,
  pause,
  resume,
  stop
} = usePdfReader(uri);

     return (
    <View style={styles.container}>
      <ReaderHeader title={name} />
      <ReaderProgress currentPage={currentPage} totalPages={totalPages} />

      <Pdf
        ref={pdfRef}
        source={{uri}}
        style={styles.pdf}
        scale={scale}
        trustAllCerts={false}
        onLoadComplete={(pageCount) => {
        console.log('PDF Loaded:', pageCount);

          setTotalPages(pageCount);
        }}
        onPageChanged={(page) => {
          console.log('PDF Page Changed:', page);

          setCurrentPage(page);
        }}
        onError={(error) => {
          console.log('PDF Error:', error);
        }}
      />

      <ReaderToolbar
  currentPage={currentPage}
  totalPages={totalPages}
  onPrevious={previousPage}
  onNext={nextPage}
/>
<ReaderPlaybackControls
  isPlaying={isPlaying}
  isPaused={isPaused}
  onPlay={play}
  onPause={pause}
  onResume={resume}
  onStop={stop}
/>



      <ReaderControls
        scale={scale}
        onZoomIn={() => {
          setScale(prev => Math.min(prev + 0.25, 5));
        }}
        onZoomOut={() => {
          setScale(prev => Math.max(prev - 0.25, 1));
        }}
      />
      <TouchableOpacity
  onPress={() => navigation.navigate('ReadingSettings' as never)}
  style={{
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 100,
  }}>
  <Text style={{ fontSize: 24 }}>⚙️</Text>
</TouchableOpacity>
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