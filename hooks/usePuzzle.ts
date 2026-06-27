import { Chess, Move, Square } from 'chess.js';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { Puzzle } from '@/types';
import { movesMatch, tryMove } from '@/lib/chessUtils';

type PuzzleStatus = 'playing' | 'correct' | 'wrong';

export function usePuzzle(puzzle: Puzzle | null) {
  const [fen, setFen] = useState<string | undefined>(undefined);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<Square | null>(null);
  const [status, setStatus] = useState<PuzzleStatus>('playing');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);

  useEffect(() => {
    if (!puzzle) return;
    setFen(puzzle.fen);
    setStep(0);
    setSelected(null);
    setStatus('playing');
    setFeedback(null);
    setLastMove(null);
  }, [puzzle]);

  const chess = useMemo(() => new Chess(fen), [fen]);

  const legalTargets = useMemo(() => {
    if (!selected || status !== 'playing') return new Set<Square>();
    const moves = chess.moves({ square: selected, verbose: true }) as Move[];
    return new Set(moves.map((move) => move.to));
  }, [chess, selected, status]);

  const expectedMove = puzzle?.solution[step] ?? null;

  const applySolutionMove = useCallback(
    (san: string) => {
      const nextChess = new Chess(fen);
      const move = nextChess.move(san);
      if (!move) return;
      setLastMove({ from: move.from, to: move.to });
      setFen(nextChess.fen());
    },
    [fen]
  );

  const advanceAfterCorrect = useCallback(
    (nextStep: number) => {
      if (!puzzle) return;

      if (nextStep >= puzzle.solution.length) {
        setStatus('correct');
        setFeedback('정답입니다! 퍼즐을 완료했어요.');
        return;
      }

      const opponentMove = puzzle.solution[nextStep];
      setTimeout(() => {
        applySolutionMove(opponentMove);
        const afterStep = nextStep + 1;
        setStep(afterStep);

        if (afterStep >= puzzle.solution.length) {
          setStatus('correct');
          setFeedback('정답입니다! 퍼즐을 완료했어요.');
        } else {
          setFeedback('좋아요! 다음 수를 찾아보세요.');
        }
      }, 450);
    },
    [applySolutionMove, puzzle]
  );

  const selectSquare = useCallback(
    (square: Square) => {
      if (!puzzle || status !== 'playing') return;

      const piece = chess.get(square);

      if (selected) {
        if (legalTargets.has(square)) {
          const move = tryMove(chess, selected, square);
          if (!move || !expectedMove) return;

          if (movesMatch(move, expectedMove)) {
            setLastMove({ from: move.from, to: move.to });
            setFen(chess.fen());
            setSelected(null);
            advanceAfterCorrect(step + 1);
            return;
          }

          setStatus('wrong');
          setFeedback('아쉬워요. 다시 시도해보세요.');
          setSelected(null);
          return;
        }

        if (piece && piece.color === chess.turn()) {
          setSelected(square);
          return;
        }

        setSelected(null);
        return;
      }

      if (piece && piece.color === chess.turn()) {
        setSelected(square);
      }
    },
    [advanceAfterCorrect, chess, expectedMove, legalTargets, puzzle, selected, status, step]
  );

  const retry = useCallback(() => {
    if (!puzzle) return;
    setFen(puzzle.fen);
    setStep(0);
    setSelected(null);
    setStatus('playing');
    setFeedback(null);
    setLastMove(null);
  }, [puzzle]);

  const showHint = useCallback(() => {
    if (!puzzle?.hint) return;
    setFeedback(puzzle.hint);
  }, [puzzle]);

  return {
    chess,
    selected,
    lastMove,
    legalTargets,
    status,
    feedback,
    selectSquare,
    retry,
    showHint,
  };
}
