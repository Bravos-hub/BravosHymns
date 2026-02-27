import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

import { AppDrawerContent } from '@/components/app-drawer-content';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const background = useThemeColor({}, 'background');
  const text = useThemeColor({}, 'text');
  const primary = useThemeColor({}, 'primary');

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Drawer
        drawerContent={(props) => <AppDrawerContent {...props} />}
        screenOptions={{
          drawerType: 'slide',
          drawerStyle: {
            backgroundColor: background,
            width: 320,
          },
          drawerActiveTintColor: primary,
          drawerInactiveTintColor: text,
          drawerLabelStyle: {
            fontSize: 18,
            marginLeft: -10,
          },
          headerStyle: {
            backgroundColor: background,
          },
          headerTintColor: text,
          headerTitleStyle: {
            fontWeight: '700',
          },
          sceneStyle: {
            backgroundColor: background,
          },
        }}>
        <Drawer.Screen
          name="index"
          options={{
            headerShown: false,
            title: 'Bravos Hymns',
            drawerLabel: 'Home',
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
            drawerIcon: ({ color, size }) => <Ionicons name="information-circle-outline" size={size} color={color} />,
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
          name="settings"
          options={{
            title: 'Settings',
            drawerLabel: 'Settings',
            drawerIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} />,
          }}
        />
      </Drawer>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}
