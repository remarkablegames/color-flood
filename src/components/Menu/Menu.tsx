import type { Difficulty, DifficultyId } from 'src/types/game';

import { DifficultyPicker } from '../DifficultyPicker';

interface MenuProps {
  difficulty: Difficulty;
  onChangeDifficulty: (id: DifficultyId) => void;
  onStart: () => void;
}

export function Menu({ difficulty, onChangeDifficulty, onStart }: MenuProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          New game
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Choose a difficulty, then start a fresh board.
        </p>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
          Difficulty
        </p>
        <DifficultyPicker onChange={onChangeDifficulty} value={difficulty.id} />
      </div>

      <p className="text-center text-sm text-slate-500 dark:text-slate-400">
        {difficulty.size} × {difficulty.size} grid ·{' '}
        {difficulty.colorIds.length} colors · {difficulty.moveLimit} moves
      </p>

      <button
        className="w-full rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:from-sky-400 hover:to-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:outline-none active:from-sky-600 active:to-indigo-600 dark:shadow-indigo-950/40 dark:focus-visible:ring-offset-slate-900"
        onClick={onStart}
        type="button"
      >
        New game
      </button>

      <p className="rounded-2xl bg-slate-100 px-4 py-3 text-sm leading-relaxed text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        Your flood starts in the top-left corner. Each color spreads through
        connected cells and absorbs matching neighbors. Flood the whole grid
        before you run out of moves.
      </p>
    </div>
  );
}
