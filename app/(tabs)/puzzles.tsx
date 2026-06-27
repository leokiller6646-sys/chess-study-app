import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';

import ChessBoard from '@/components/ChessBoard';
import PuzzleCard from '@/components/PuzzleCard';
import { Text, View } from '@/components/Themed';
import { PUZZLES } from '@/data/puzzles';
import { usePuzzle } from '@/hooks/usePuzzle';
import { sideLabel } from '@/lib/chessUtils';
import { Puzzle } from '@/types';

export default function PuzzlesScreen() {
  const [activePuzzle, setActivePuzzle] = useState<Puzzle>(PUZZLES[0]);
  const { chess, selected, lastMove, legalTargets, status, feedback, selectSquare, retry, showHint } =
    usePuzzle(activePuzzle);

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        <Text style={styles.heading}>퍼즐 목록</Text>
        {PUZZLES.map((puzzle) => (
          <PuzzleCard
            key={puzzle.id}
            puzzle={puzzle}
            selected={activePuzzle.id === puzzle.id}
            onPress={() => setActivePuzzle(puzzle)}
          />
        ))}
      </ScrollView>

      <ScrollView style={styles.workspace} contentContainerStyle={styles.workspaceContent}>
        <Text style={styles.title}>{activePuzzle.title}</Text>
        <Text style={styles.subtitle}>
          {sideLabel(chess.turn())} 차례 · {activePuzzle.theme}
        </Text>

        <ChessBoard
          chess={chess}
          selected={selected}
          legalTargets={legalTargets}
          lastMove={lastMove}
          onSquarePress={selectSquare}
          disabled={status !== 'playing'}
        />

        {feedback && (
          <View
            style={[
              styles.feedback,
              status === 'correct' && styles.feedbackCorrect,
              status === 'wrong' && styles.feedbackWrong,
            ]}>
            <Text style={styles.feedbackText}>{feedback}</Text>
          </View>
        )}

        <View style={styles.actions}>
          <Pressable style={[styles.button, styles.secondaryButton]} onPress={showHint}>
            <Text style={styles.secondaryButtonText}>힌트</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={retry}>
            <Text style={styles.buttonText}>다시 풀기</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  list: {
    maxHeight: 220,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(128,128,128,0.2)',
  },
  listContent: {
    padding: 16,
    paddingBottom: 8,
  },
  heading: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
  },
  workspace: {
    flex: 1,
  },
  workspaceContent: {
    padding: 20,
    alignItems: 'center',
    paddingBottom: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.65,
    marginBottom: 16,
  },
  feedback: {
    marginTop: 16,
    padding: 12,
    borderRadius: 10,
    width: '100%',
    backgroundColor: 'rgba(128,128,128,0.12)',
  },
  feedbackCorrect: {
    backgroundColor: 'rgba(107, 142, 35, 0.18)',
  },
  feedbackWrong: {
    backgroundColor: 'rgba(200, 60, 60, 0.15)',
  },
  feedbackText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
    backgroundColor: 'transparent',
  },
  button: {
    backgroundColor: '#6b8e23',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#6b8e23',
  },
  secondaryButtonText: {
    color: '#6b8e23',
    fontWeight: '700',
  },
});
