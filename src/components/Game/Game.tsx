import { getDifficultyColors } from 'src/config/game';
import { useColorFlood } from 'src/hooks/useColorFlood';
import type { Difficulty } from 'src/types/game';

import { Board } from '../Board';
import { ColorPicker } from '../ColorPicker';
import { GameStatus } from '../GameStatus';

interface GameProps {
  difficulty: Difficulty;
  random?: () => number;
}

export function Game({ difficulty, random }: GameProps) {
  const {
    board,
    status,
    currentColor,
    movesLeft,
    movesUsed,
    floodedCells,
    progress,
    flood,
    newGame,
  } = useColorFlood(difficulty, random);

  return (
    <section aria-label="Color Flood game" className="flex flex-col gap-4">
      <dl className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-slate-100 px-4 py-2.5 text-center dark:bg-slate-800">
          <dt className="text-[0.65rem] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Moves left
          </dt>
          <dd
            className="text-2xl font-bold text-slate-900 tabular-nums dark:text-white"
            data-testid="moves-left"
          >
            {movesLeft}
          </dd>
        </div>
        <div className="rounded-2xl bg-slate-100 px-4 py-2.5 text-center dark:bg-slate-800">
          <dt className="text-[0.65rem] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Flooded
          </dt>
          <dd
            className="text-2xl font-bold text-slate-900 tabular-nums dark:text-white"
            data-testid="progress"
          >
            {progress}%
          </dd>
        </div>
      </dl>

      <div
        aria-hidden="true"
        className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${String(progress)}%` }}
        />
      </div>

      <Board board={board} floodedCells={floodedCells} progress={progress} />

      <ColorPicker
        colors={getDifficultyColors(difficulty)}
        currentColor={currentColor}
        disabled={status !== 'playing'}
        onSelect={flood}
      />

      <GameStatus
        movesUsed={movesUsed}
        onNewGame={newGame}
        progress={progress}
        status={status}
      />
    </section>
  );
}
