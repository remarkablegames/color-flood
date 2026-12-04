import { useState } from 'react';
import { DEFAULT_DIFFICULTY, DIFFICULTY_BY_ID } from 'src/config/game';
import type { DifficultyId } from 'src/types/game';

import { DifficultyPicker } from '../DifficultyPicker';
import { Game } from '../Game';

export function App() {
  const [difficulty, setDifficulty] = useState(DEFAULT_DIFFICULTY);

  function handleDifficultyChange(id: DifficultyId) {
    setDifficulty(DIFFICULTY_BY_ID[id]);
  }

  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center gap-6 px-3 py-8 sm:px-6">
      <header className="text-center">
        <div className="flex items-center justify-center gap-2">
          <img alt="" className="h-12 w-12" src="logo.svg" />
          <h1 className="bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl dark:from-sky-400 dark:via-indigo-400 dark:to-purple-400">
            Color Flood
          </h1>
        </div>
        <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-300">
          Flood the board from the top-left. Pick a color to spread.
        </p>
      </header>

      <section
        aria-label="Color Flood settings and board"
        className="w-full max-w-xl rounded-3xl border border-white/60 bg-white/85 p-4 shadow-xl shadow-indigo-500/10 backdrop-blur sm:p-6 dark:border-white/10 dark:bg-slate-900/85 dark:shadow-black/30"
      >
        <DifficultyPicker
          onChange={handleDifficultyChange}
          value={difficulty.id}
        />

        <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
          {difficulty.size} × {difficulty.size} grid ·{' '}
          {difficulty.colorIds.length} colors · {difficulty.moveLimit} moves
        </p>

        <div className="mt-5">
          <Game difficulty={difficulty} key={difficulty.id} />
        </div>
      </section>

      <p className="text-center text-xs text-slate-500 dark:text-slate-400">
        Flood every cell before you run out of moves.
      </p>
    </main>
  );
}
