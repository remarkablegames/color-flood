export type ColorId =
  'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple' | 'pink';

export interface Color {
  id: ColorId;
  name: string;
  swatchClassName: string;
}

export type Board = ColorId[][];

export type GamePhase = 'playing' | 'won' | 'lost';

export type DifficultyId = 'easy' | 'normal' | 'hard';

export interface Difficulty {
  id: DifficultyId;
  label: string;
  size: number;
  moveLimit: number;
  colorIds: ColorId[];
}

export interface GameState {
  board: Board;
  movesUsed: number;
  status: GamePhase;
}

export type CellCoordinate = readonly [row: number, column: number];
