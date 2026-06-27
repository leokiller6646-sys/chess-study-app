import { ScrollView, StyleSheet } from 'react-native';

import LessonCard from '@/components/LessonCard';
import { Text, View } from '@/components/Themed';
import { LESSONS } from '@/data/lessons';

export default function LessonsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>레슨</Text>
      <Text style={styles.subtitle}>기본 규칙부터 전술, 엔드게임까지 차근차근 배워보세요.</Text>

      <View style={styles.list}>
        {LESSONS.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    opacity: 0.65,
    marginBottom: 20,
    lineHeight: 22,
  },
  list: {
    width: '100%',
  },
});
