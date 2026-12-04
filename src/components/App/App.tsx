import { useRef, useState } from 'react';
import { DEFAULT_DIFFICULTY, DIFFICULTY_BY_ID } from 'src/config/game';
import type { DifficultyId } from 'src/types/game';

import { Button } from '../Button';
import type { GameHandle } from '../Game';
import { Game } from '../Game';
import { Menu } from '../Menu';

type Screen = 'menu' | 'game';

const CARD_CLASS_NAME =
  'w-full max-w-xl rounded-3xl border border-white/60 bg-white/85 p-4 shadow-xl shadow-indigo-500/10 backdrop-blur sm:p-6 dark:border-white/10 dark:bg-slate-900/85 dark:shadow-black/30';

export function App() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [difficulty, setDifficulty] = useState(DEFAULT_DIFFICULTY);
  const gameRef = useRef<GameHandle>(null);

  function handleDifficultyChange(id: DifficultyId) {
    setDifficulty(DIFFICULTY_BY_ID[id]);
  }

  function startGame() {
    setScreen('game');
  }

  function openMenu() {
    setScreen('menu');
  }

  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center gap-6 px-3 py-8 sm:px-6">
      {screen === 'menu' && (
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
      )}

      <section
        aria-label={screen === 'menu' ? 'Color Flood menu' : 'Color Flood game'}
        className={CARD_CLASS_NAME}
      >
        {screen === 'menu' ? (
          <Menu
            difficulty={difficulty}
            onChangeDifficulty={handleDifficultyChange}
            onStart={startGame}
          />
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <Button
                variant="outline"
                size="sm"
                startIcon={<span aria-hidden="true">←</span>}
                onClick={openMenu}
                type="button"
              >
                Menu
              </Button>

              <Button
                variant="outline"
                size="sm"
                startIcon={<span aria-hidden="true">↻</span>}
                onClick={() => gameRef.current?.restart()}
                type="button"
              >
                Restart
              </Button>

              <p className="text-right text-sm text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {difficulty.label}
                </span>
                {' · '}
                {difficulty.size} × {difficulty.size}
              </p>
            </div>

            <Game ref={gameRef} difficulty={difficulty} />
          </div>
        )}
      </section>
    </main>
  );
}
