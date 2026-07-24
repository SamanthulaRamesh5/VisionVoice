import AsyncStorage from '@react-native-async-storage/async-storage';

export const StorageKeys = {
  READING_SETTINGS: 'reading_settings',
} as const;

export const storage = {
  async setString(key: string, value: string): Promise<void> {
    await AsyncStorage.setItem(key, value);
  },

  async getString(key: string): Promise<string | null> {
    return await AsyncStorage.getItem(key);
  },

  async delete(key: string): Promise<void> {
    await AsyncStorage.removeItem(key);
  },

  async clear(): Promise<void> {
    await AsyncStorage.clear();
  },
};