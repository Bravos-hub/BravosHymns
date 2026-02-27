import AsyncStorage from '@react-native-async-storage/async-storage';

import { APP_LANGUAGES, type AppLanguage } from '@/constants/languages';

const DEFAULT_LANGUAGE_KEY = 'app.default_language';

export async function getDefaultLanguage(): Promise<AppLanguage | null> {
  const value = await AsyncStorage.getItem(DEFAULT_LANGUAGE_KEY);
  if (!value) {
    return null;
  }

  if (APP_LANGUAGES.includes(value as AppLanguage)) {
    return value as AppLanguage;
  }

  return null;
}

export async function setDefaultLanguage(language: AppLanguage): Promise<void> {
  await AsyncStorage.setItem(DEFAULT_LANGUAGE_KEY, language);
}
