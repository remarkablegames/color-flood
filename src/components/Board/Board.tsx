import { useEffect, useRef } from 'react';
import { COLOR_MAP } from 'src/config/game';
import type { Board as BoardGrid, CellCoordinate } from 'src/types/game';

const STAGGER_MS = 60;
const ANIMATION_DURATION_MS = 300;

interface BoardProps {
  board: BoardGrid;
  floodedCells: CellCoordinate[];
  newlyFloodedCells: CellCoordinate[];
  progress: number;
  showArrow?: boolean;
}

export function Board({
  board,
  floodedCells,
  newlyFloodedCells,
  progress,
  showArrow = false,
}: BoardProps) {
  const flooded = new Set(
    floodedCells.map(([row, column]) => `${String(row)}:${String(column)}`),
  );
  const cellRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-move: reduce)').matches;

    if (prefersReducedMotion || newlyFloodedCells.length === 0) {
      return;
    }

    newlyFloodedCells.forEach(([row, column], index) => {
      const key = `${String(row)}:${String(column)}`;
      const element = cellRefs.current[key];

      /* v8 ignore start */
      if (!element || typeof element.animate !== 'function') {
        return;
      }

      element.animate(
        [
          {
            transform: 'scale(1)',
            boxShadow: '0 0 0 0 rgba(255, 255, 255, 0.6)',
          },
          {
            transform: 'scale(1.08)',
            boxShadow: '0 0 0 4px rgba(255, 255, 255, 0.35)',
          },
          {
            transform: 'scale(1)',
            boxShadow: '0 0 0 0 rgba(255, 255, 255, 0)',
          },
        ],
        {
          duration: ANIMATION_DURATION_MS,
          delay: index * STAGGER_MS,
          easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
          fill: 'both',
        },
      );
      /* v8 ignore stop */
    });
  }, [newlyFloodedCells]);

  return (
    <div
      aria-label={`Game board, ${String(progress)}% flooded`}
      className="rounded-2xl border border-slate-200/80 bg-slate-100/80 p-1.5 shadow-inner sm:p-2 dark:border-white/10 dark:bg-slate-800/80"
      role="img"
    >
      <div className="relative w-full">
        {showArrow && (
          <div
            aria-label="Start here"
            className="pointer-events-none absolute -top-6 -translate-x-1/2 animate-bounce motion-reduce:animate-none sm:-top-7"
            style={{ left: `calc(50% / ${String(board.length)})` }}
          >
            <svg
              className="h-6 w-6 text-slate-500 sm:h-7 sm:w-7 dark:text-slate-400"
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        )}

        <div
          aria-hidden="true"
          className="grid gap-[2px]"
          style={{
            gridTemplateColumns: `repeat(${String(board.length)}, minmax(0, 1fr))`,
          }}
        >
          {board.map((row, rowIndex) =>
            row.map((colorId, columnIndex) => {
              const key = `${String(rowIndex)}:${String(columnIndex)}`;
              const isFlooded = flooded.has(key);

              return (
                <div
                  ref={(element) => {
                    cellRefs.current[key] = element ?? null;
                  }}
                  className={`aspect-square rounded-[3px] motion-reduce:transition-none ${
                    COLOR_MAP[colorId].swatchClassName
                  } ${isFlooded ? 'ring-1 ring-white/30 ring-inset' : ''}`}
                  data-color={colorId}
                  data-flooded={isFlooded}
                  key={key}
                />
              );
            }),
          )}
        </div>
      </div>
    </div>
  );
}
