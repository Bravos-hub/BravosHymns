import AsyncStorage from '@react-native-async-storage/async-storage';

import { USER_DEFAULT_LANGUAGES, type UserDefaultLanguage } from '@/constants/languages';

const DEFAULT_LANGUAGE_KEY = 'app.default_language';

export async function getDefaultLanguage(): Promise<UserDefaultLanguage | null> {
  const value = await AsyncStorage.getItem(DEFAULT_LANGUAGE_KEY);
  if (!value) {
    return null;
  }

  if (USER_DEFAULT_LANGUAGES.includes(value as UserDefaultLanguage)) {
    return value as UserDefaultLanguage;
  }

  return null;
}

export async function setDefaultLanguage(language: UserDefaultLanguage): Promise<void> {
  await AsyncStorage.setItem(DEFAULT_LANGUAGE_KEY, language);
}
