import { Chess, Move, Square } from 'chess.js';
import { useCallback, useMemo, useState } from 'react';

import { tryMove } from '@/lib/chessUtils';

type LastMove = { from: Square; to: Square };

export function useChessGame(initialFen?: string) {
  const [fen, setFen] = useState(initialFen ?? undefined);
  const [selected, setSelected] = useState<Square | null>(null);
  const [lastMove, setLastMove] = useState<LastMove | null>(null);

  const chess = useMemo(() => new Chess(fen), [fen]);

  const legalTargets = useMemo(() => {
    if (!selected) return new Set<Square>();
    const moves = chess.moves({ square: selected, verbose: true }) as Move[];
    return new Set(moves.map((move) => move.to));
  }, [chess, selected]);

  const reset = useCallback(() => {
    setFen(initialFen ?? undefined);
    setSelected(null);
    setLastMove(null);
  }, [initialFen]);

  const selectSquare = useCallback(
    (square: Square) => {
      const piece = chess.get(square);

      if (selected) {
        if (legalTargets.has(square)) {
          const move = tryMove(chess, selected, square);
          if (move) {
            setLastMove({ from: move.from, to: move.to });
            setFen(chess.fen());
            setSelected(null);
            return move;
          }
        }

        if (piece && piece.color === chess.turn()) {
          setSelected(square);
          return null;
        }

        setSelected(null);
        return null;
      }

      if (piece && piece.color === chess.turn()) {
        setSelected(square);
      }

      return null;
    },
    [chess, legalTargets, selected]
  );

  return {
    chess,
    fen,
    selected,
    lastMove,
    legalTargets,
    reset,
    selectSquare,
    setFen,
    setSelected,
    setLastMove,
  };
}
