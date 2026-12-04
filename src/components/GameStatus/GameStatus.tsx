import type { GamePhase } from 'src/types/game';

interface GameStatusProps {
  status: GamePhase;
  movesUsed: number;
  progress: number;
  onNewGame: () => void;
}

export function GameStatus({
  status,
  movesUsed,
  progress,
  onNewGame,
}: GameStatusProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <p
        aria-live="polite"
        className="min-h-5 text-center text-sm text-slate-600 dark:text-slate-300"
      >
        {status === 'won'
          ? `🎉 You flooded the board in ${String(movesUsed)} moves!`
          : status === 'lost'
            ? `Out of moves — ${String(progress)}% flooded. Try again!`
            : 'Pick a color to flood the board.'}
      </p>

      <button
        className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:outline-none dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 dark:focus-visible:ring-offset-slate-900"
        onClick={onNewGame}
        type="button"
      >
        New game
      </button>
    </div>
  );
}
