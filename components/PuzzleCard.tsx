import { StyleSheet, TouchableOpacity } from 'react-native';

import { Text, View } from '@/components/Themed';
import { difficultyLabel } from '@/lib/chessUtils';
import { Puzzle } from '@/types';

type Props = {
  puzzle: Puzzle;
  selected: boolean;
  onPress: () => void;
};

export default function PuzzleCard({ puzzle, selected, onPress }: Props) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.card, selected && styles.selected]}>
        <View style={styles.header}>
          <Text style={styles.title}>{puzzle.title}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{difficultyLabel(puzzle.difficulty)}</Text>
          </View>
        </View>
        <Text style={styles.theme}>{puzzle.theme}</Text>
        <Text style={styles.description}>{puzzle.description}</Text>
      </View>
    </TouchableOpacity>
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
  selected: {
    borderColor: '#6b8e23',
    borderWidth: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
  },
  badge: {
    backgroundColor: '#6b8e23',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  theme: {
    fontSize: 13,
    opacity: 0.6,
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
});
