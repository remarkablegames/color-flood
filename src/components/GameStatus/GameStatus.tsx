import type { GamePhase } from 'src/types/game';

interface GameStatusProps {
  status: GamePhase;
  movesUsed: number;
  progress: number;
}

export function GameStatus({ status, movesUsed, progress }: GameStatusProps) {
  return (
    <p
      aria-live="polite"
      className="min-h-5 text-center text-sm text-slate-600 dark:text-slate-300"
    >
      {status === 'won'
        ? `🎉 You flooded the board in ${String(movesUsed)} moves!`
        : status === 'lost'
          ? `Out of moves — ${String(progress)}% flooded. Try again from the menu.`
          : 'Pick a color to flood the board.'}
    </p>
  );
}
