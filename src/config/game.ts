import type { Color, ColorId, Difficulty, DifficultyId } from 'src/types/game';

export const COLOR_MAP: Record<ColorId, Color> = {
  red: { id: 'red', name: 'Red', swatchClassName: 'bg-red-500' },
  orange: { id: 'orange', name: 'Orange', swatchClassName: 'bg-orange-500' },
  yellow: { id: 'yellow', name: 'Yellow', swatchClassName: 'bg-yellow-400' },
  green: { id: 'green', name: 'Green', swatchClassName: 'bg-green-500' },
  blue: { id: 'blue', name: 'Blue', swatchClassName: 'bg-blue-500' },
  purple: { id: 'purple', name: 'Purple', swatchClassName: 'bg-purple-500' },
  pink: { id: 'pink', name: 'Pink', swatchClassName: 'bg-pink-500' },
};

const easy: Difficulty = {
  id: 'easy',
  label: 'Easy',
  size: 10,
  moveLimit: 20,
  colorIds: ['red', 'yellow', 'green', 'blue', 'purple'],
};

const normal: Difficulty = {
  id: 'normal',
  label: 'Normal',
  size: 14,
  moveLimit: 25,
  colorIds: ['red', 'orange', 'yellow', 'green', 'blue', 'purple'],
};

const hard: Difficulty = {
  id: 'hard',
  label: 'Hard',
  size: 18,
  moveLimit: 32,
  colorIds: ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink'],
};

export const DIFFICULTIES: Difficulty[] = [easy, normal, hard];

export const DIFFICULTY_BY_ID: Record<DifficultyId, Difficulty> = {
  easy,
  normal,
  hard,
};

export const DEFAULT_DIFFICULTY = normal;

export function getDifficultyColors(difficulty: Difficulty): Color[] {
  return difficulty.colorIds.map((id) => COLOR_MAP[id]);
}
