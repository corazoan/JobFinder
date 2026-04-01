import { StyleSheet, TextInput, Pressable, ScrollView, View, Alert, Platform } from 'react-native';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useJobStore } from '@/hooks/use-job-store';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { scrapeJobsWithMCP } from '@/lib/mcp-client';

export default function HomeScreen() {
  const { preferences, setPreferences, setLoading, setJobs } = useJobStore();
  const colorScheme = useColorScheme() ?? 'light';
  const router = useRouter();

  const handleSearch = async () => {
    if (!preferences.title) {
      const msg = 'Please enter a job title';
      if (Platform.OS === 'web') alert(msg);
      else Alert.alert('Error', msg);
      return;
    }

    setLoading(true);
    router.push('/(tabs)/explore');
    
    try {
      const results = await scrapeJobsWithMCP(preferences);
      setJobs(results);
    } catch (error) {
      console.error(error);
      const msg = 'Failed to fetch jobs. Make sure the MCP server is running.';
      if (Platform.OS === 'web') alert(msg);
      else Alert.alert('Error', msg);
    } finally {
      setLoading(false);
    }
  };

  const types = ['Full-time', 'Internship', 'Part-time', 'Contract', 'Remote'];
  const experiences = ['Any', 'Entry', 'Mid', 'Senior'];

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <ThemedText type="title" style={styles.title}>Find Your Dream Job</ThemedText>
          <ThemedText style={styles.subtitle}>Set your preferences and let our MCP agent scrape the best opportunities for you.</ThemedText>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Job Title or Keywords</ThemedText>
            <TextInput
              style={[styles.input, { color: Colors[colorScheme].text, borderColor: Colors[colorScheme].icon }]}
              placeholder="e.g. Software Engineer, Product Manager"
              placeholderTextColor={Colors[colorScheme].icon}
              value={preferences.title}
              onChangeText={(text) => setPreferences({ title: text })}
            />
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Location</ThemedText>
            <TextInput
              style={[styles.input, { color: Colors[colorScheme].text, borderColor: Colors[colorScheme].icon }]}
              placeholder="e.g. Remote, Bangalore, San Francisco"
              placeholderTextColor={Colors[colorScheme].icon}
              value={preferences.location}
              onChangeText={(text) => setPreferences({ location: text })}
            />
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Job Type</ThemedText>
            <View style={styles.chipContainer}>
              {types.map((t) => (
                <Pressable
                  key={t}
                  onPress={() => setPreferences({ type: t as any })}
                  style={[
                    styles.chip,
                    { borderColor: Colors[colorScheme].icon + '40' }, // Added some transparency
                    preferences.type === t && { backgroundColor: Colors[colorScheme].tint, borderColor: Colors[colorScheme].tint }
                  ]}
                >
                  <ThemedText style={[
                    styles.chipText, 
                    preferences.type === t && { color: Colors[colorScheme].background, fontWeight: '700' }
                  ]}>{t}</ThemedText>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Experience Level</ThemedText>
            <View style={styles.chipContainer}>
              {experiences.map((e) => (
                <Pressable
                  key={e}
                  onPress={() => setPreferences({ experience: e as any })}
                  style={[
                    styles.chip,
                    { borderColor: Colors[colorScheme].icon + '40' },
                    preferences.experience === e && { backgroundColor: Colors[colorScheme].tint, borderColor: Colors[colorScheme].tint }
                  ]}
                >
                  <ThemedText style={[
                    styles.chipText, 
                    preferences.experience === e && { color: Colors[colorScheme].background, fontWeight: '700' }
                  ]}>{e}</ThemedText>
                </Pressable>
              ))}
            </View>
          </View>

          <Pressable 
            style={[styles.button, { backgroundColor: Colors[colorScheme].tint }]} 
            onPress={handleSearch}
          >
            <ThemedText style={[styles.buttonText, { color: Colors[colorScheme].background }]}>Start Scraping Jobs</ThemedText>
          </Pressable>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    height: 56,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingHorizontal: 20,
    fontSize: 16,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  button: {
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
