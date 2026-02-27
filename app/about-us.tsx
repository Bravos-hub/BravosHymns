import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function AboutUsScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">About Us</ThemedText>
      <ThemedText>Information about Bravos Hymns will appear here.</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 10,
  },
});
