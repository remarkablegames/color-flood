import { useState } from 'react';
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
  progress: number;
  flood: (color: ColorId) => void;
  newGame: () => void;
}

export function useColorFlood(
  difficulty: Difficulty,
  random: () => number = Math.random,
): UseColorFloodResult {
  const [game, setGame] = useState(() => createGame(difficulty, random));

  function flood(color: ColorId) {
    setGame((state) => playMove(state, color, difficulty.moveLimit));
  }

  function newGame() {
    setGame(createGame(difficulty, random));
  }

  const floodedCells = getFloodedCells(game.board);
  const totalCells = difficulty.size * difficulty.size;
  const progress = Math.round((floodedCells.length / totalCells) * 100);

  return {
    board: game.board,
    status: game.status,
    currentColor: game.board[0][0],
    movesLeft: difficulty.moveLimit - game.movesUsed,
    movesUsed: game.movesUsed,
    floodedCells,
    progress,
    flood,
    newGame,
  };
}
