import {
  NativeModules,
  NativeEventEmitter,
  EmitterSubscription,
} from 'react-native';

const { Speech } = NativeModules;

console.log('NativeModules:', Object.keys(NativeModules));
console.log('Speech module:', NativeModules.Speech);

const speechEmitter = new NativeEventEmitter(Speech);

export interface VoiceInfo {
  name: string;
  locale: string;
  quality: number;
  network: boolean;
}

type SpeechType = {
  initialize(): Promise<boolean>;

  speak(text: string): Promise<boolean>;

  stop(): Promise<boolean>;

  destroy(): Promise<boolean>;

  setRate(rate: number): void;

  setPitch(pitch: number): void;

  setLanguage(language: string): Promise<boolean>;

  getVoices(): Promise<VoiceInfo[]>;

  setVoice(voiceName: string): Promise<boolean>;

  addSpeechStartedListener(
    callback: (utteranceId: string) => void,
  ): EmitterSubscription;

  addSpeechFinishedListener(
    callback: (utteranceId: string) => void,
  ): EmitterSubscription;

  addSpeechErrorListener(
    callback: (utteranceId: string) => void,
  ): EmitterSubscription;
};

const SpeechService: SpeechType = {
  initialize: () => Speech.initialize(),

  speak: (text: string) => Speech.speak(text),

  stop: () => Speech.stop(),

  destroy: () => Speech.destroy(),

  setRate: (rate: number) => Speech.setRate(rate),

  setPitch: (pitch: number) => Speech.setPitch(pitch),

  setLanguage: (language: string) => Speech.setLanguage(language),

  getVoices: () => Speech.getVoices(),

  setVoice: (voiceName: string) => Speech.setVoice(voiceName),

  addSpeechStartedListener: callback =>
    speechEmitter.addListener('SpeechStarted', callback),

  addSpeechFinishedListener: callback =>
    speechEmitter.addListener('SpeechFinished', callback),

  addSpeechErrorListener: callback =>
    speechEmitter.addListener('SpeechError', callback),
};

export default SpeechService;