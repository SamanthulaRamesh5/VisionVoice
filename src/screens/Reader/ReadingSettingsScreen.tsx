import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { useReadingSettings } from '../../hooks/useReadingSettings';
import SettingChip from '../../components/SettingChip';

import {
    LANGUAGES,
  SPEECH_RATES} from '../../constants/readingSettings';
import Speech,{VoiceInfo} from '../../native/Speech';

const ReadingSettingsScreen = () => {

    const [voices, setVoices] = useState<VoiceInfo[]>([]);
const [loadingVoices, setLoadingVoices] = useState(true);
useEffect(() => {
  loadVoices();
}, []);
const {
  settings,
  setSpeechRate,
  setLanguage,
  setVoiceName,
  resetSettings,
} = useReadingSettings();
  console.log('SPEECH_RATES =', SPEECH_RATES);
  console.log('Current speechRate:', settings.speechRate);

console.log('settings =', settings);
const loadVoices = async () => {
  try {
    const availableVoices = await Speech.getVoices();

    const supportedLocales = [
      'en-IN',
      'en-US',
      'hi-IN',
      'te-IN',
      'ta-IN',
      'kn-IN',
      'ml-IN',
    ];
    const LANGUAGES = [
  { label: 'English', code: 'en-US' },
  { label: 'Telugu', code: 'te-IN' },
  { label: 'Hindi', code: 'hi-IN' },
  { label: 'Tamil', code: 'ta-IN' },
  { label: 'Kannada', code: 'kn-IN' },
  { label: 'Malayalam', code: 'ml-IN' },
];

    const filtered = availableVoices
      .filter(
        voice =>
          supportedLocales.includes(voice.locale) &&
          voice.name &&
          voice.locale,
      )
      .sort((a, b) => {
        if (a.locale !== b.locale) {
          return a.locale.localeCompare(b.locale);
        }

        // Prefer local voices over network voices
        return Number(a.network) - Number(b.network);
      })
      .filter(
        (voice, index, array) =>
          index === array.findIndex(v => v.locale === voice.locale),
      );

    setVoices(filtered);
  } catch (error) {
    console.error('Failed to load voices', error);
  } finally {
    setLoadingVoices(false);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>

        <Text style={styles.title}>
          Reading Settings
        </Text>

        {/* Speech Speed */}

        <View style={styles.card}>
          <Text style={styles.heading}>
            Reading Speed
          </Text>

          <View style={styles.chipContainer}>
            {SPEECH_RATES.map(rate => (
  <SettingChip
    key={rate}
    title={`${rate}x`}
    selected={settings.speechRate === rate}
    onPress={() => {
      console.log('Pressed:', rate);
      setSpeechRate(rate);
    }}
  />
))}
          </View>
        </View>

        {/* Languages */}

     <View style={styles.card}>
  <Text style={styles.heading}>Language</Text>

  <View style={styles.chipContainer}>
    {LANGUAGES.map(lang => (
      <SettingChip
        key={lang.id}
        title={lang.label}
        selected={settings.language === lang.id}
        onPress={() => {
          setLanguage(lang.id);
        }}
      />
    ))}
  </View>
</View>

        {/* Reset */}

        <TouchableOpacity
          style={styles.resetButton}
          onPress={resetSettings}>
          <Text style={styles.resetText}>
            Reset to Defaults
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

export default ReadingSettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
    color: '#111827',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,

    elevation: 3,
  },

  heading: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#111827',
  },

  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginVertical: 6,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  chipText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  selectedChip: {
  backgroundColor: '#1976D2',
  borderColor: '#1976D2',
},

selectedChipText: {
  color: '#FFFFFF',
  fontWeight: '700',
},


  resetButton: {
    backgroundColor: '#1976D2',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },

  resetText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});