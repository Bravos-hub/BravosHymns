import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Bravos Hymns</ThemedText>
      <ThemedText style={styles.subtitle}>
        Offline hymnbook app foundation. Tabs have been removed from routing.
      </ThemedText>

      <Link href="/modal" style={styles.link}>
        <ThemedText type="link">Open modal</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 10,
  },
  subtitle: {
    textAlign: 'center',
  },
  link: {
    marginTop: 8,
  },
});
