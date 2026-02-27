import { Ionicons } from '@expo/vector-icons';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

export function AppDrawerContent(props: DrawerContentComponentProps) {
  const insets = useSafeAreaInsets();
  const background = useThemeColor({}, 'background');
  const icon = useThemeColor({}, 'icon');
  const text = useThemeColor({}, 'text');
  const secondary = useThemeColor({}, 'secondary');

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={[
        styles.container,
        {
          backgroundColor: background,
          paddingTop: insets.top + 8,
          paddingBottom: insets.bottom + 8,
        },
      ]}>
      <View style={styles.listContainer}>
        <DrawerItemList {...props} />
      </View>

      <View style={[styles.footer, { borderTopColor: `${icon}22` }]}>
        <View style={[styles.footerAvatar, { backgroundColor: secondary }]}>
          <Ionicons name="person" size={14} color="#fff" />
        </View>
        <ThemedText style={[styles.footerText, { color: text }]}>BRAVE OLIMI</ThemedText>
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
  listContainer: {
    flex: 1,
  },
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  footerAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 18,
    fontWeight: '700',
  },
});
