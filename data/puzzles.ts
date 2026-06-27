import { Puzzle } from '@/types';

export const PUZZLES: Puzzle[] = [
  {
    id: 'back-rank-mate',
    title: '백랭크 메이트',
    theme: '체크메이트',
    difficulty: 'beginner',
    fen: '4r1k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 1 32',
    solution: ['Re8#'],
    description: '룩을 이용해 8번째 랭크에서 체크메이트를 완성하세요.',
    hint: '적 킹이 뒤쪽 랭크에 갇혀 있습니다.',
  },
  {
    id: 'queen-mate',
    title: '퀸 메이트',
    theme: '체크메이트',
    difficulty: 'beginner',
    fen: '6k1/5Qpp/6p1/8/8/8/8/7K w - - 0 1',
    solution: ['Qf8#'],
    description: '퀸으로 한 수 만에 게임을 끝내세요.',
    hint: '킹이 코너 쪽에 있습니다.',
  },
  {
    id: 'scholar-mate',
    title: '스콜라 메이트',
    theme: '체크메이트',
    difficulty: 'beginner',
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 4',
    solution: ['Qxf7#'],
    description: '퀸과 비숍으로 f7 약점을 노려 한 수 만에 메이트하세요.',
    hint: 'f7 폰을 잡으면서 체크메이트가 됩니다.',
  },
  {
    id: 'knight-fork',
    title: '나이트 포크',
    theme: '전술',
    difficulty: 'intermediate',
    fen: '8/8/8/8/3n1k2/2K5/8/3N4 w - - 0 1',
    solution: ['Ne3+'],
    description: '나이트로 킹과 다른 기물을 동시에 공격하는 포크를 만드세요.',
    hint: '킹 쪽으로 체크를 넣으면서 d4 나이트를 위협할 수 있습니다.',
  },
  {
    id: 'discovered-attack',
    title: '발견 공격',
    theme: '전술',
    difficulty: 'intermediate',
    fen: '4r1k1/5ppp/2p5/8/1b6/8/PP3PPP/RNBQ1RK1 w - - 0 1',
    solution: ['Qd5'],
    description: '퀸을 움직여 뒤쪽 기물의 공격선을 열어보세요.',
    hint: '비숍과 퀸이 같은 대각선에 있습니다.',
  },
  {
    id: 'mate-in-two',
    title: '2수 메이트',
    theme: '체크메이트',
    difficulty: 'advanced',
    fen: '6k1/5ppp/8/8/8/5Q2/5PPP/6K1 w - - 0 1',
    solution: ['Qf7+', 'Kh8', 'Qf8#'],
    description: '연속 공격으로 2수 안에 메이트를 완성하세요.',
    hint: '먼저 체크로 킹을 구석으로 몰아넣으세요.',
  },
];

export function getPuzzleById(id: string): Puzzle | undefined {
  return PUZZLES.find((puzzle) => puzzle.id === id);
}
