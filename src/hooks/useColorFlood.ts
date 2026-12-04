import { useEffect, useRef, useState } from 'react';
import type {
  Board,
  CellCoordinate,
  ColorId,
  Difficulty,
  GamePhase,
} from 'src/types/game';
import { createGame, getFloodedCells, playMove } from 'src/utils/game';

export interface UseColorFloodResult {
  board: Board;
  status: GamePhase;
  currentColor: ColorId;
  movesLeft: number;
  movesUsed: number;
  floodedCells: CellCoordinate[];
  newlyFloodedCells: CellCoordinate[];
  progress: number;
  flood: (color: ColorId) => void;
  restart: () => void;
}

export function useColorFlood(
  difficulty: Difficulty,
  random: () => number = Math.random,
): UseColorFloodResult {
  const [game, setGame] = useState(() => createGame(difficulty, random));
  const [newlyFloodedCells, setNewlyFloodedCells] = useState<CellCoordinate[]>(
    [],
  );
  const previousFloodedCells = useRef<CellCoordinate[]>([]);

  function flood(color: ColorId) {
    setGame((state) => playMove(state, color, difficulty.moveLimit));
  }

  function restart() {
    setGame(() => createGame(difficulty, random));
    setNewlyFloodedCells([]);
  }

  const floodedCells = getFloodedCells(game.board);
  const totalCells = difficulty.size * difficulty.size;
  const progress = Math.round((floodedCells.length / totalCells) * 100);

  useEffect(() => {
    const previousSize = previousFloodedCells.current.length;
    const currentFlooded = getFloodedCells(game.board);

    if (previousSize === 0) {
      previousFloodedCells.current = currentFlooded;
      return;
    }

    const previous = new Set(
      previousFloodedCells.current.map(
        ([row, column]) => `${String(row)}:${String(column)}`,
      ),
    );

    const newlyFlooded = currentFlooded.filter(
      ([row, column]) => !previous.has(`${String(row)}:${String(column)}`),
    );

    previousFloodedCells.current = currentFlooded;
    setNewlyFloodedCells(newlyFlooded);
  }, [game.board]);

  return {
    board: game.board,
    status: game.status,
    currentColor: game.board[0][0],
    movesLeft: difficulty.moveLimit - game.movesUsed,
    movesUsed: game.movesUsed,
    floodedCells,
    newlyFloodedCells,
    progress,
    flood,
    restart,
  };
}
