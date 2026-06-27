import { Chess, Square } from 'chess.js';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BOARD } from '@/constants/chessTheme';
import { pieceToSymbol } from '@/lib/chessUtils';

type Props = {
  chess: Chess;
  selected: Square | null;
  legalTargets: Set<Square>;
  lastMove?: { from: Square; to: Square } | null;
  onSquarePress: (square: Square) => void;
  flipped?: boolean;
  disabled?: boolean;
};

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

export default function ChessBoard({
  chess,
  selected,
  legalTargets,
  lastMove,
  onSquarePress,
  flipped = false,
  disabled = false,
}: Props) {
  const kingInCheck = chess.isCheck() ? findKingSquare(chess, chess.turn()) : null;

  const ranks = flipped ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 6, 5, 4, 3, 2, 1, 0];
  const files = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];

  return (
    <View style={styles.wrapper}>
      <View style={styles.board}>
        {ranks.map((rank) => (
          <View key={`rank-${rank}`} style={styles.row}>
            {files.map((file) => {
              const square = `${FILES[file]}${8 - rank}` as Square;
              const isLight = (file + rank) % 2 === 0;
              const piece = chess.get(square);
              const isSelected = selected === square;
              const isLegal = legalTargets.has(square);
              const isLast =
                lastMove && (lastMove.from === square || lastMove.to === square);
              const isCheck = kingInCheck === square;

              return (
                <Pressable
                  key={square}
                  disabled={disabled}
                  onPress={() => onSquarePress(square)}
                  style={[
                    styles.square,
                    { backgroundColor: isLight ? BOARD.light : BOARD.dark },
                    isSelected && styles.selected,
                    isLast && styles.lastMove,
                    isCheck && styles.inCheck,
                  ]}>
                  {isLegal && !piece && <View style={styles.dot} />}
                  {isLegal && piece && <View style={styles.captureRing} />}
                  {piece && (
                    <Text style={[styles.piece, piece.color === 'b' && styles.blackPiece]}>
                      {pieceToSymbol(piece.color, piece.type)}
                    </Text>
                  )}
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

function findKingSquare(chess: Chess, color: 'w' | 'b'): Square | null {
  for (let rank = 0; rank < 8; rank += 1) {
    for (let file = 0; file < 8; file += 1) {
      const square = `${FILES[file]}${8 - rank}` as Square;
      const piece = chess.get(square);
      if (piece?.type === 'k' && piece.color === color) {
        return square;
      }
    }
  }
  return null;
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
  },
  board: {
    borderWidth: 3,
    borderColor: '#5c4033',
    borderRadius: 4,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
  },
  square: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    backgroundColor: BOARD.selected,
  },
  lastMove: {
    backgroundColor: BOARD.lastMove,
  },
  inCheck: {
    backgroundColor: BOARD.check,
  },
  piece: {
    fontSize: 32,
    lineHeight: 36,
    color: '#fff',
    textShadowColor: 'rgba(0,0,0,0.85)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  blackPiece: {
    color: '#1a1a1a',
    textShadowColor: 'rgba(255,255,255,0.35)',
  },
  dot: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: BOARD.legalMove,
  },
  captureRing: {
    position: 'absolute',
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 4,
    borderColor: BOARD.legalMove,
  },
});
