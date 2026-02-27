import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { USER_DEFAULT_LANGUAGES, type UserDefaultLanguage } from '@/constants/languages';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

type LanguageOnboardingScreenProps = {
  isSubmitting: boolean;
  onSelectLanguage: (language: UserDefaultLanguage) => void;
};

export function LanguageOnboardingScreen({
  isSubmitting,
  onSelectLanguage,
}: LanguageOnboardingScreenProps) {
  const text = useThemeColor({}, 'text');
  const icon = useThemeColor({}, 'icon');
  const tint = useThemeColor({}, 'tint');

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <ThemedText type="title" style={styles.title}>
            Choose Default Language
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Select one language to use when you open Bravos Hymns.
          </ThemedText>

          <View style={styles.list}>
            {USER_DEFAULT_LANGUAGES.map((language) => (
              <Pressable
                key={language}
                disabled={isSubmitting}
                onPress={() => onSelectLanguage(language)}
                style={[
                  styles.languageButton,
                  {
                    borderColor: `${icon}33`,
                    backgroundColor: `${tint}12`,
                  },
                  isSubmitting ? styles.languageButtonDisabled : undefined,
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Use ${language} as default language`}>
                <ThemedText style={[styles.languageLabel, { color: text }]}>{language}</ThemedText>
              </Pressable>
            ))}
          </View>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 10,
  },
  title: {
    textAlign: 'center',
    fontSize: 36,
    lineHeight: 40,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 16,
  },
  list: {
    gap: 12,
  },
  languageButton: {
    minHeight: 52,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  languageButtonDisabled: {
    opacity: 0.7,
  },
  languageLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
});
