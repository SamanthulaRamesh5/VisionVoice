/**
 * Supported speech rates.
 * These values are used throughout the app.
 */
export const SPEECH_RATES = [
  0.5,
  0.75,
  1.0,
  1.25,
  1.5,
  1.75,
  2.0,
] as const;

/**
 * Languages supported in Sprint 2.3.1.
 * Later (Sprint 2.3.2) these will be replaced
 * with the voices available on the user's device.
 */
export const LANGUAGES = [
  {
    id: 'en-US',
    label: 'English (US)',
    nativeLabel: 'English',
  },
  {
    id: 'en-GB',
    label: 'English (UK)',
    nativeLabel: 'English',
  },
  {
    id: 'hi-IN',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
  },
  {
    id: 'te-IN',
    label: 'Telugu',
    nativeLabel: 'తెలుగు',
  },
  {
    id: 'ta-IN',
    label: 'Tamil',
    nativeLabel: 'தமிழ்',
  },
  {
    id: 'kn-IN',
    label: 'Kannada',
    nativeLabel: 'ಕನ್ನಡ',
  },
  {
    id: 'ml-IN',
    label: 'Malayalam',
    nativeLabel: 'മലയാളം',
  },
] as const;

export const DEFAULT_SPEECH_RATE = 1.0;
export const DEFAULT_LANGUAGE = 'en-US';