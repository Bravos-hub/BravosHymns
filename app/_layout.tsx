import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { AppDrawerContent } from '@/components/app-drawer-content';
import { LanguageOnboardingScreen } from '@/components/language-onboarding-screen';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import type { UserDefaultLanguage } from '@/constants/languages';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useThemeColor } from '@/hooks/use-theme-color';
import { getDefaultLanguage, setDefaultLanguage } from '@/lib/language-preference';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const background = useThemeColor({}, 'background');
  const surface = useThemeColor({}, 'surface');
  const text = useThemeColor({}, 'text');
  const [selectedLanguage, setSelectedLanguage] = useState<UserDefaultLanguage | null>(null);
  const [isLanguageReady, setIsLanguageReady] = useState(false);
  const [isSubmittingLanguage, setIsSubmittingLanguage] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadLanguage = async () => {
      try {
        const language = await getDefaultLanguage();
        if (isMounted) {
          setSelectedLanguage(language);
        }
      } finally {
        if (isMounted) {
          setIsLanguageReady(true);
        }
      }
    };

    loadLanguage();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLanguageSelection = async (language: UserDefaultLanguage) => {
    if (isSubmittingLanguage) {
      return;
    }

    setIsSubmittingLanguage(true);
    try {
      await setDefaultLanguage(language);
      setSelectedLanguage(language);
    } finally {
      setIsSubmittingLanguage(false);
    }
  };

  const showLanguageOnboarding = isLanguageReady && !selectedLanguage;
  const showApp = isLanguageReady && !!selectedLanguage;

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      {!isLanguageReady ? (
        <ThemedView style={styles.loadingScreen}>
          <ThemedText>Loading...</ThemedText>
        </ThemedView>
      ) : showLanguageOnboarding ? (
        <LanguageOnboardingScreen
          isSubmitting={isSubmittingLanguage}
          onSelectLanguage={handleLanguageSelection}
        />
      ) : showApp ? (
        <Drawer
          drawerContent={(props) => <AppDrawerContent {...props} />}
          screenOptions={({ navigation, route }) => ({
            drawerType: 'slide',
            drawerStyle: {
              backgroundColor: background,
              width: 320,
            },
            drawerActiveTintColor: text,
            drawerInactiveTintColor: text,
            drawerActiveBackgroundColor: 'transparent',
            drawerLabelStyle: {
              fontSize: 18,
              marginLeft: -10,
            },
            headerStyle: {
              backgroundColor: surface,
            },
            headerTintColor: text,
            headerTitleStyle: {
              fontWeight: '700',
            },
            headerLeft:
              route.name === 'index'
                ? undefined
                : () => (
                    <Pressable
                      onPress={() => navigation.navigate('index')}
                      style={styles.headerBackButton}
                      accessibilityRole="button"
                      accessibilityLabel="Back to home">
                      <Ionicons name="arrow-back" size={22} color={text} />
                    </Pressable>
                  ),
            sceneStyle: {
              backgroundColor: background,
            },
          })}>
          <Drawer.Screen
            name="index"
            options={{
              headerShown: false,
              title: 'Bravos Hymns',
              drawerLabel: 'Home',
              drawerItemStyle: { display: 'none' },
              drawerIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
            }}
          />
          <Drawer.Screen
            name="my-favourites"
            options={{
              title: 'My favourites',
              drawerLabel: 'My favourites',
              drawerIcon: ({ color, size }) => <Ionicons name="heart-outline" size={size} color={color} />,
            }}
          />
          <Drawer.Screen
            name="about-us"
            options={{
              title: 'About Us',
              drawerLabel: 'About Us',
              drawerIcon: ({ color, size }) => (
                <Ionicons name="information-circle-outline" size={size} color={color} />
              ),
            }}
          />
          <Drawer.Screen
            name="privacy"
            options={{
              title: 'Privacy',
              drawerLabel: 'Privacy',
              drawerIcon: ({ color, size }) => <Ionicons name="lock-closed-outline" size={size} color={color} />,
            }}
          />
          <Drawer.Screen
            name="faqs"
            options={{
              title: 'FAQs',
              drawerLabel: 'FAQs',
              drawerIcon: ({ color, size }) => <Ionicons name="help-circle-outline" size={size} color={color} />,
            }}
          />
          <Drawer.Screen
            name="share-app"
            options={{
              title: 'Share App',
              drawerLabel: 'Share App',
              drawerIcon: ({ color, size }) => <Ionicons name="share-social-outline" size={size} color={color} />,
            }}
          />
          <Drawer.Screen
            name="contact-support"
            options={{
              title: 'Contact Support',
              drawerLabel: 'Contact Support',
              drawerIcon: ({ color, size }) => <Ionicons name="headset-outline" size={size} color={color} />,
            }}
          />
          <Drawer.Screen
            name="settings"
            options={{
              title: 'Settings',
              drawerLabel: 'Settings',
              drawerIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} />,
            }}
          />
        </Drawer>
      ) : null}
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  headerBackButton: {
    marginLeft: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
