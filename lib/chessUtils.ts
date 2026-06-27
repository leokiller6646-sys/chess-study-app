import { Chess, Move, Square } from 'chess.js';

import { PIECE_SYMBOLS } from '@/constants/chessTheme';

export function pieceToSymbol(color: string, type: string): string {
  return PIECE_SYMBOLS[`${color}${type}`] ?? '?';
}

export function squareToCoords(square: Square): { file: number; rank: number } {
  const file = square.charCodeAt(0) - 'a'.charCodeAt(0);
  const rank = 8 - parseInt(square[1], 10);
  return { file, rank };
}

export function coordsToSquare(file: number, rank: number): Square {
  return `${String.fromCharCode('a'.charCodeAt(0) + file)}${8 - rank}` as Square;
}

export function movesMatch(userMove: Move, expectedSan: string): boolean {
  return userMove.san === expectedSan || userMove.lan === expectedSan;
}

export function tryMove(chess: Chess, from: Square, to: Square): Move | null {
  const move = chess.move({ from, to, promotion: 'q' });
  return move ?? null;
}

export function sideLabel(turn: 'w' | 'b'): string {
  return turn === 'w' ? '백' : '흑';
}

export function difficultyLabel(difficulty: string): string {
  switch (difficulty) {
    case 'beginner':
      return '입문';
    case 'intermediate':
      return '중급';
    case 'advanced':
      return '고급';
    default:
      return difficulty;
  }
}

export function gameStatusText(chess: Chess): string | null {
  if (chess.isCheckmate()) return '체크메이트!';
  if (chess.isStalemate()) return '스테일메이트';
  if (chess.isDraw()) return '무승부';
  if (chess.isCheck()) return '체크!';
  return null;
}
