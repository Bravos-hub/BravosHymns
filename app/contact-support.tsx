import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ContactSupportScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Contact Support</ThemedText>
      <ThemedText>Support channels and contact details will appear here.</ThemedText>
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
