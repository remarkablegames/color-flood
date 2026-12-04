import type {
  Board,
  CellCoordinate,
  ColorId,
  Difficulty,
  GameState,
} from 'src/types/game';

const DIRECTIONS: CellCoordinate[] = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

export function createBoard(
  size: number,
  colorIds: ColorId[],
  random: () => number,
): Board {
  return Array.from({ length: size }, () =>
    Array.from(
      { length: size },
      () => colorIds[Math.floor(random() * colorIds.length)],
    ),
  );
}

export function getFloodedCells(board: Board): CellCoordinate[] {
  const size = board.length;
  const target = board[0][0];
  const visited = board.map((row) => row.map(() => false));
  const floodedCells: CellCoordinate[] = [[0, 0]];

  visited[0][0] = true;

  for (const [row, column] of floodedCells) {
    for (const [rowOffset, columnOffset] of DIRECTIONS) {
      const nextRow = row + rowOffset;
      const nextColumn = column + columnOffset;

      if (
        nextRow < 0 ||
        nextRow >= size ||
        nextColumn < 0 ||
        nextColumn >= size ||
        visited[nextRow][nextColumn] ||
        board[nextRow][nextColumn] !== target
      ) {
        continue;
      }

      visited[nextRow][nextColumn] = true;
      floodedCells.push([nextRow, nextColumn]);
    }
  }

  return floodedCells;
}

export function floodBoard(board: Board, color: ColorId): Board {
  const nextBoard = board.map((row) => [...row]);

  for (const [row, column] of getFloodedCells(board)) {
    nextBoard[row][column] = color;
  }

  return nextBoard;
}

export function isBoardFlooded(board: Board): boolean {
  return getFloodedCells(board).length === board.length * board.length;
}

export function createGame(
  difficulty: Difficulty,
  random: () => number,
): GameState {
  return {
    board: createBoard(difficulty.size, difficulty.colorIds, random),
    movesUsed: 0,
    status: 'playing',
  };
}

export function playMove(
  game: GameState,
  color: ColorId,
  moveLimit: number,
): GameState {
  if (game.status !== 'playing' || color === game.board[0][0]) {
    return game;
  }

  const board = floodBoard(game.board, color);
  const movesUsed = game.movesUsed + 1;
  const status = isBoardFlooded(board)
    ? 'won'
    : movesUsed >= moveLimit
      ? 'lost'
      : 'playing';

  return { board, movesUsed, status };
}
