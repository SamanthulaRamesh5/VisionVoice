import React, {
  createContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

import { ReadingSettings } from '../models/ReadingSettings';
import { defaultReadingSettings } from './defaultReadingSettings';
import { storage, StorageKeys } from '../storage/storage';
import Speech from '../native/Speech';

interface ReadingSettingsContextType {
  settings: ReadingSettings;

  setSpeechRate: (rate: number) => void;
  setSpeechPitch: (pitch: number) => void;
  setLanguage: (language: string) => void;
  setVoiceName: (voiceName: string) => void;

  resetSettings: () => void;
}

export const ReadingSettingsContext =
  createContext<ReadingSettingsContextType | undefined>(undefined);

export const ReadingSettingsProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [settings, setSettings] =
    useState<ReadingSettings>(defaultReadingSettings);

  const [speechReady, setSpeechReady] = useState(false);

  /**
   * Initialize Speech Engine
   */
  useEffect(() => {
    const initSpeech = async () => {
      try {
        await Speech.initialize();

        const voices = await Speech.getVoices();
        console.log('Available Voices:', voices);
        

        setSpeechReady(true);
      } catch (error) {
        console.warn('Speech initialization failed', error);
      }
    };

    initSpeech();

    return () => {
      Speech.destroy();
    };
  }, []);

  /**
   * Load settings
   */
  useEffect(() => {
    const loadSettings = async () => {
      try {
        // const json = storage.getString(StorageKeys.READING_SETTINGS);
        const json = await storage.getString(StorageKeys.READING_SETTINGS);

        if (json) {
          const saved = JSON.parse(json) as ReadingSettings;
          setSettings(saved);
        }
      } catch (error) {
        console.warn('Failed to load reading settings', error);
      }
    };

    loadSettings();
  }, []);

  /**
   * Save settings and apply them
   */
  useEffect(() => {
    const saveSettings = async () => {
      try {
        storage.setString(
          StorageKeys.READING_SETTINGS,
          JSON.stringify(settings),
        );

        if (!speechReady) {
          return;
        }

        await Speech.setRate(settings.speechRate);

        await Speech.setPitch(settings.speechPitch);

        await Speech.setLanguage(settings.language);

        if (settings.voiceName) {
          await Speech.setVoice(settings.voiceName);
        }
      } catch (error) {
        console.warn('Failed to save/apply settings', error);
      }
    };

    saveSettings();
  }, [settings, speechReady]);

  const setSpeechRate = (speechRate: number) => {
    setSettings(prev => ({
      ...prev,
      speechRate,
    }));
  };

  const setSpeechPitch = (speechPitch: number) => {
    setSettings(prev => ({
      ...prev,
      speechPitch,
    }));
  };

  const setLanguage = (language: string) => {
    setSettings(prev => ({
      ...prev,
      language,
    }));
  };

  const setVoiceName = (voiceName: string) => {
    setSettings(prev => ({
      ...prev,
      voiceName,
    }));
  };

  const resetSettings = () => {
    setSettings(defaultReadingSettings);
  };

  return (
    <ReadingSettingsContext.Provider
      value={{
        settings,
        setSpeechRate,
        setSpeechPitch,
        setLanguage,
        setVoiceName,
        resetSettings,
      }}>
      {children}
    </ReadingSettingsContext.Provider>
  );
};