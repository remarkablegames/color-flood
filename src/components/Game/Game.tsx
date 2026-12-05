import type { Ref } from 'react';
import { useEffect, useImperativeHandle } from 'react';
import { getDifficultyColors } from 'src/config/game';
import { useColorFlood } from 'src/hooks/useColorFlood';
import type { ColorId, Difficulty } from 'src/types/game';
import { error, success, type } from 'websfx';

import { Board } from '../Board';
import { ColorPicker } from '../ColorPicker';
import { Confetti } from '../Confetti';
import { GameStatus } from '../GameStatus';

interface GameProps {
  difficulty: Difficulty;
  random?: () => number;
  ref?: Ref<GameHandle>;
}

export interface GameHandle {
  restart: () => void;
}

export function Game({ difficulty, random, ref }: GameProps) {
  const {
    board,
    status,
    currentColor,
    movesLeft,
    movesUsed,
    floodedCells,
    newlyFloodedCells,
    progress,
    flood,
    restart,
  } = useColorFlood(difficulty, random);

  useImperativeHandle(
    ref,
    () => ({
      restart,
    }),
    [restart],
  );

  const handleSelect = (color: ColorId) => {
    flood(color);
    type();
  };

  useEffect(() => {
    if (status === 'won') {
      success({ pitch: 1.5 });
    } else if (status === 'lost') {
      error({ volume: 0.3 });
    }
  }, [status]);

  useEffect(() => {
    if (newlyFloodedCells.length > 0) {
      // v8 ignore start
      setTimeout(() => {
        type();
      }, 50);
      // v8 ignore stop
    }
  }, [newlyFloodedCells]);

  return (
    <div className="flex flex-col gap-4">
      <Confetti status={status} />

      <GameStatus movesUsed={movesUsed} progress={progress} status={status} />

      <ColorPicker
        colors={getDifficultyColors(difficulty)}
        currentColor={currentColor}
        disabled={status !== 'playing'}
        onSelect={handleSelect}
      />

      <Board
        board={board}
        floodedCells={floodedCells}
        newlyFloodedCells={newlyFloodedCells}
        progress={progress}
        showArrow={movesUsed === 0}
      />

      <dl className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-slate-100 px-4 py-2.5 text-center dark:bg-slate-800">
          <dt className="text-sm font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Moves left
          </dt>
          <dd
            className="text-2xl font-bold text-slate-900 tabular-nums dark:text-white"
            aria-label="Moves left"
          >
            {movesLeft}
          </dd>
        </div>
        <div className="rounded-2xl bg-slate-100 px-4 py-2.5 text-center dark:bg-slate-800">
          <dt className="text-sm font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Flooded
          </dt>
          <dd
            className="text-2xl font-bold text-slate-900 tabular-nums dark:text-white"
            aria-label="Flooded"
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
    </div>
  );
}
