import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { getLessonById } from '@/data/lessons';
import { difficultyLabel } from '@/lib/chessUtils';

export default function LessonDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = getLessonById(id ?? '');

  if (!lesson) {
    return (
      <View style={styles.container}>
        <Text>레슨을 찾을 수 없습니다.</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: lesson.title }} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.metaRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{difficultyLabel(lesson.difficulty)}</Text>
          </View>
          <Text style={styles.meta}>{lesson.durationMinutes}분</Text>
        </View>

        <Text style={styles.summary}>{lesson.summary}</Text>

        {lesson.sections.map((section) => (
          <View key={section.heading} style={styles.section}>
            <Text style={styles.sectionHeading}>{section.heading}</Text>
            <Text style={styles.sectionBody}>{section.body}</Text>
          </View>
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
    backgroundColor: 'transparent',
  },
  badge: {
    backgroundColor: '#2f6fab',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  meta: {
    fontSize: 13,
    opacity: 0.6,
  },
  summary: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
    opacity: 0.85,
  },
  section: {
    marginBottom: 24,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(128,128,128,0.15)',
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  sectionBody: {
    fontSize: 15,
    lineHeight: 24,
    opacity: 0.88,
  },
});
