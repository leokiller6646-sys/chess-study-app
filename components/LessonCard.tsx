import { StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

import { Text, View } from '@/components/Themed';
import { difficultyLabel } from '@/lib/chessUtils';
import { Lesson } from '@/types';

type Props = {
  lesson: Lesson;
};

export default function LessonCard({ lesson }: Props) {
  return (
    <Link href={`/lesson/${lesson.id}`} asChild>
      <TouchableOpacity activeOpacity={0.8}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>{lesson.title}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{difficultyLabel(lesson.difficulty)}</Text>
            </View>
          </View>
          <Text style={styles.summary}>{lesson.summary}</Text>
          <Text style={styles.meta}>{lesson.durationMinutes}분 · {lesson.sections.length}개 섹션</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(128,128,128,0.25)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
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
  summary: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  meta: {
    fontSize: 12,
    opacity: 0.55,
  },
});
