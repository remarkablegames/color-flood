import type { Board, Difficulty, GameState } from 'src/types/game';
import {
  createBoard,
  createGame,
  floodBoard,
  getFloodedCells,
  isBoardFlooded,
  playMove,
} from 'src/utils/game';

const board: Board = [
  ['red', 'blue', 'red'],
  ['red', 'red', 'blue'],
  ['blue', 'red', 'red'],
];

const difficulty: Difficulty = {
  id: 'easy',
  label: 'Easy',
  size: 2,
  moveLimit: 3,
  colorIds: ['red', 'blue'],
};

const game: GameState = {
  board: [
    ['red', 'blue'],
    ['blue', 'red'],
  ],
  movesUsed: 0,
  status: 'playing',
};

describe('createBoard', () => {
  it('creates a square board from the supplied colors', () => {
    const values = [0, 0.9, 0.25, 0.75];
    let index = 0;

    const result = createBoard(2, ['red', 'blue'], () => values[index++]);

    expect(result).toEqual([
      ['red', 'blue'],
      ['red', 'blue'],
    ]);
  });
});

describe('getFloodedCells', () => {
  it('returns the connected region from the top-left', () => {
    expect(getFloodedCells(board)).toEqual([
      [0, 0],
      [1, 0],
      [1, 1],
      [2, 1],
      [2, 2],
    ]);
  });
});

describe('floodBoard', () => {
  it('recolors the flooded region without mutating the board', () => {
    const result = floodBoard(board, 'green');

    expect(result).toEqual([
      ['green', 'blue', 'red'],
      ['green', 'green', 'blue'],
      ['blue', 'green', 'green'],
    ]);
    expect(result).not.toBe(board);
    expect(result[0]).not.toBe(board[0]);
    expect(board[0][0]).toBe('red');
  });
});

describe('isBoardFlooded', () => {
  it('checks whether every cell belongs to the flood', () => {
    const floodedBoard: Board = [
      ['green', 'green'],
      ['green', 'green'],
    ];

    expect(isBoardFlooded(board)).toBe(false);
    expect(isBoardFlooded(floodedBoard)).toBe(true);
  });
});

describe('createGame', () => {
  it('creates a playing game from the difficulty config', () => {
    expect(createGame(difficulty, () => 0)).toEqual({
      board: [
        ['red', 'red'],
        ['red', 'red'],
      ],
      movesUsed: 0,
      status: 'playing',
    });
  });
});

describe('playMove', () => {
  it('floods the region and uses a move', () => {
    const result = playMove(game, 'blue', 3);

    expect(result).toEqual({
      board: [
        ['blue', 'blue'],
        ['blue', 'red'],
      ],
      movesUsed: 1,
      status: 'playing',
    });
    expect(game.board[0][0]).toBe('red');
  });

  it('ignores the current color', () => {
    expect(playMove(game, 'red', 3)).toBe(game);
  });

  it('ignores moves after the game ends', () => {
    const finishedGame: GameState = { ...game, status: 'won' };

    expect(playMove(finishedGame, 'blue', 3)).toBe(finishedGame);
  });

  it('wins when the board is fully flooded', () => {
    const winningGame: GameState = {
      board: [
        ['red', 'red'],
        ['red', 'red'],
      ],
      movesUsed: 0,
      status: 'playing',
    };

    const result = playMove(winningGame, 'blue', 3);

    expect(result).toEqual({
      board: [
        ['blue', 'blue'],
        ['blue', 'blue'],
      ],
      movesUsed: 1,
      status: 'won',
    });
  });

  it('wins when the board is flooded on the last move', () => {
    const winningGame: GameState = {
      board: [
        ['red', 'red'],
        ['red', 'red'],
      ],
      movesUsed: 0,
      status: 'playing',
    };

    expect(playMove(winningGame, 'blue', 1).status).toBe('won');
  });

  it('loses when the move limit is reached', () => {
    const result = playMove(game, 'blue', 1);

    expect(result.movesUsed).toBe(1);
    expect(result.status).toBe('lost');
  });
});
