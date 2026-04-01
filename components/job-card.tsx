import { StyleSheet, Pressable, View, Linking } from 'react-native';
import { ExpoImage } from 'expo-image';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { Job } from '@/hooks/use-job-store';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from './ui/icon-symbol';

export function JobCard({ job }: { job: Job }) {
  const colorScheme = useColorScheme() ?? 'light';

  const handleApply = () => {
    Linking.openURL(job.link);
  };

  const getSourceColor = (source: string) => {
    switch (source) {
      case 'LinkedIn': return '#0077B5';
      case 'Indeed': return '#2164f3';
      case 'Internshala': return '#008BDC';
      default: return Colors[colorScheme].tint;
    }
  };

  return (
    <ThemedView style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <ThemedText style={styles.title}>{job.title}</ThemedText>
          <ThemedText style={styles.company}>{job.company}</ThemedText>
        </View>
        <View style={[styles.sourceBadge, { backgroundColor: getSourceColor(job.source) }]}>
          <ThemedText style={[
            styles.sourceText, 
            getSourceColor(job.source) === Colors[colorScheme].tint && { color: Colors[colorScheme].background }
          ]}>{job.source}</ThemedText>
        </View>
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.infoItem}>
          <IconSymbol name="mappin.and.ellipse" size={16} color={Colors[colorScheme].icon} />
          <ThemedText style={styles.infoText}>{job.location}</ThemedText>
        </View>
        <View style={styles.infoItem}>
          <IconSymbol name="calendar" size={16} color={Colors[colorScheme].icon} />
          <ThemedText style={styles.infoText}>{job.postedDate}</ThemedText>
        </View>
        {job.salary && (
          <View style={styles.infoItem}>
            <IconSymbol name="banknote" size={16} color={Colors[colorScheme].icon} />
            <ThemedText style={styles.infoText}>{job.salary}</ThemedText>
          </View>
        )}
      </View>

      <ThemedText numberOfLines={3} style={styles.description}>
        {job.description}
      </ThemedText>

      <Pressable style={[styles.applyButton, { backgroundColor: getSourceColor(job.source) }]} onPress={handleApply}>
        <ThemedText style={[
          styles.applyText,
          getSourceColor(job.source) === Colors[colorScheme].tint && { color: Colors[colorScheme].background }
        ]}>Apply Now</ThemedText>
        <IconSymbol 
          name="arrow.up.right" 
          size={16} 
          color={getSourceColor(job.source) === Colors[colorScheme].tint ? Colors[colorScheme].background : "#fff"} 
        />
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(150, 150, 150, 0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
    marginRight: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  company: {
    fontSize: 16,
    opacity: 0.8,
  },
  sourceBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  sourceText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  infoContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: {
    fontSize: 14,
    opacity: 0.7,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
    marginBottom: 16,
  },
  applyButton: {
    flexDirection: 'row',
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  applyText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
