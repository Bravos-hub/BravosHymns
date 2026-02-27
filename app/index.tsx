import { Ionicons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { useEffect, useMemo, useState } from 'react';
import { Appearance, FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HYMN_CATALOG_BY_LANGUAGE, type HymnCatalogItem } from '@/constants/hymn-catalog';
import type { UserDefaultLanguage } from '@/constants/languages';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useThemeColor } from '@/hooks/use-theme-color';
import { getDefaultLanguage } from '@/lib/language-preference';

export default function HomeScreen() {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [defaultLanguage, setDefaultLanguage] = useState<UserDefaultLanguage>('Runyankore');
  const colorScheme = useColorScheme();
  const tint = useThemeColor({}, 'tint');
  const icon = useThemeColor({}, 'icon');
  const text = useThemeColor({}, 'text');
  const background = useThemeColor({}, 'background');
  const surface = useThemeColor({}, 'surface');
  const isDarkTheme = colorScheme === 'dark';

  const toggleTheme = () => {
    const nextTheme = isDarkTheme ? 'light' : 'dark';
    Appearance.setColorScheme(nextTheme);
  };

  const openSidebar = () => {
    navigation.dispatch(DrawerActions.toggleDrawer());
  };

  useEffect(() => {
    let isMounted = true;

    const loadDefaultLanguage = async () => {
      const language = await getDefaultLanguage();
      if (language && isMounted) {
        setDefaultLanguage(language);
      }
    };

    loadDefaultLanguage();

    return () => {
      isMounted = false;
    };
  }, []);

  const catalog = HYMN_CATALOG_BY_LANGUAGE[defaultLanguage] ?? HYMN_CATALOG_BY_LANGUAGE.English;

  const filteredCatalog = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return catalog;
    }

    return catalog.filter((hymn) => {
      const byTitle = hymn.title.toLowerCase().includes(query);
      const byNumber = String(hymn.number).includes(query);
      return byTitle || byNumber;
    });
  }, [catalog, searchQuery]);

  const renderHymnItem = ({ item }: { item: HymnCatalogItem }) => (
    <View style={styles.hymnRow}>
      <ThemedText style={styles.hymnTitle}>
        {item.number}. {item.title}
      </ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={[styles.safeArea, { backgroundColor: surface }]}>
        <View style={[styles.appBar, { borderBottomColor: `${icon}33`, backgroundColor: surface }]}>
          <View pointerEvents="none" style={styles.appBarTitleWrap}>
            <ThemedText type="subtitle" style={styles.appBarTitle}>
              Bravos Hymns
            </ThemedText>
          </View>
          <View style={styles.actions}>
            <Pressable
              onPress={toggleTheme}
              style={styles.iconButton}
              accessibilityRole="button"
              accessibilityLabel={isDarkTheme ? 'Switch to light theme' : 'Switch to dark theme'}>
              <Ionicons name={isDarkTheme ? 'sunny' : 'moon'} size={20} color={icon} />
            </Pressable>
            <Pressable
              onPress={openSidebar}
              style={styles.iconButton}
              accessibilityRole="button"
              accessibilityLabel="Open sidebar menu">
              <Ionicons name="menu" size={20} color={tint} />
            </Pressable>
          </View>
        </View>

        <View style={[styles.body, { backgroundColor: background }]}>
          <View style={styles.searchWrapper}>
            <View style={[styles.searchBar, { borderColor: `${icon}33`, backgroundColor: `${icon}10` }]}>
              <Ionicons name="search" size={18} color={icon} />
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search hymns"
                placeholderTextColor={`${icon}aa`}
                style={[styles.searchInput, { color: text }]}
                autoCorrect={false}
                autoCapitalize="none"
                returnKeyType="search"
              />
            </View>
          </View>

          <FlatList
            data={filteredCatalog}
            keyExtractor={(item) => item.id}
            renderItem={renderHymnItem}
            contentContainerStyle={styles.listContent}
            keyboardShouldPersistTaps="handled"
            ItemSeparatorComponent={() => (
              <View style={[styles.separator, { backgroundColor: `${icon}25` }]} />
            )}
            ListEmptyComponent={
              <ThemedText style={styles.emptyText}>No hymns found for this search.</ThemedText>
            }
          />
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
  body: {
    flex: 1,
  },
  appBar: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  searchWrapper: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  searchBar: {
    height: 46,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 23,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 0,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  hymnRow: {
    paddingVertical: 14,
  },
  hymnTitle: {
    fontSize: 18,
    lineHeight: 26,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
  },
  emptyText: {
    textAlign: 'center',
    paddingVertical: 24,
  },
  appBarTitleWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  appBarTitle: {
    fontSize: 22,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
