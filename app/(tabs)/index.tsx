import { Square } from 'chess.js';
import { Pressable, ScrollView, StyleSheet } from 'react-native';

import ChessBoard from '@/components/ChessBoard';
import { Text, View } from '@/components/Themed';
import { useChessGame } from '@/hooks/useChessGame';
import { gameStatusText, sideLabel } from '@/lib/chessUtils';

export default function PlayScreen() {
  const { chess, selected, lastMove, legalTargets, reset, selectSquare } = useChessGame();

  const status = gameStatusText(chess);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.appName}>CHESS STUDY APP</Text>
      <Text style={styles.title}>체스판</Text>
      <Text style={styles.subtitle}>
        {sideLabel(chess.turn())} 차례 {status ? `· ${status}` : ''}
      </Text>

      <ChessBoard
        chess={chess}
        selected={selected}
        legalTargets={legalTargets}
        lastMove={lastMove}
        onSquarePress={(square: Square) => selectSquare(square)}
      />

      <View style={styles.actions}>
        <Pressable style={styles.button} onPress={reset}>
          <Text style={styles.buttonText}>새 게임</Text>
        </Pressable>
      </View>

      <View style={styles.tipBox}>
        <Text style={styles.tipTitle}>사용법</Text>
        <Text style={styles.tipBody}>
          기물을 탭해 선택하고, 이동할 칸을 탭하세요. 합법적인 이동 칸은 점으로 표시됩니다.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    paddingBottom: 40,
  },
  appName: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.2,
    opacity: 0.55,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    opacity: 0.65,
    marginBottom: 20,
  },
  actions: {
    marginTop: 20,
    backgroundColor: 'transparent',
  },
  button: {
    backgroundColor: '#6b8e23',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  tipBox: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(128,128,128,0.2)',
  },
  tipTitle: {
    fontWeight: '700',
    marginBottom: 6,
    fontSize: 15,
  },
  tipBody: {
    fontSize: 14,
    lineHeight: 21,
    opacity: 0.8,
  },
});
