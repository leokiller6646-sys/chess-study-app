export const BOARD = {
  light: '#f0d9b5',
  dark: '#b58863',
  selected: 'rgba(255, 255, 51, 0.55)',
  lastMove: 'rgba(155, 199, 0, 0.45)',
  legalMove: 'rgba(0, 0, 0, 0.18)',
  check: 'rgba(255, 0, 0, 0.55)',
} as const;

export const PIECE_SYMBOLS: Record<string, string> = {
  wp: '♙',
  wn: '♘',
  wb: '♗',
  wr: '♖',
  wq: '♕',
  wk: '♔',
  bp: '♟',
  bn: '♞',
  bb: '♝',
  br: '♜',
  bq: '♛',
  bk: '♚',
};
