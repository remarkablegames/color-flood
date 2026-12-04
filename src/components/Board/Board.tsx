import { COLOR_MAP } from 'src/config/game';
import type { Board as BoardGrid, CellCoordinate } from 'src/types/game';

interface BoardProps {
  board: BoardGrid;
  floodedCells: CellCoordinate[];
  progress: number;
}

export function Board({ board, floodedCells, progress }: BoardProps) {
  const flooded = new Set(
    floodedCells.map(([row, column]) => `${String(row)}:${String(column)}`),
  );

  return (
    <div
      aria-label={`Game board, ${String(progress)}% flooded`}
      className="rounded-2xl border border-slate-200/80 bg-slate-100/80 p-1.5 shadow-inner sm:p-2 dark:border-white/10 dark:bg-slate-800/80"
      role="img"
    >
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
                className={`aspect-square rounded-[3px] transition-colors duration-150 motion-reduce:transition-none ${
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
  );
}
