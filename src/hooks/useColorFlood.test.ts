import { act, renderHook } from '@testing-library/react';
import { useColorFlood } from 'src/hooks/useColorFlood';
import type { Difficulty } from 'src/types/game';

const difficulty: Difficulty = {
  id: 'easy',
  label: 'Easy',
  size: 2,
  moveLimit: 3,
  colorIds: ['red', 'blue'],
};

function createRandom(values: number[]): () => number {
  let index = 0;

  return () => {
    const value = values[index % values.length];
    index += 1;
    return value;
  };
}

describe('useColorFlood', () => {
  it('starts a game with the generated board', () => {
    const random = createRandom([0, 0.9, 0.9, 0]);
    const { result } = renderHook(() => useColorFlood(difficulty, random));

    expect(result.current.board).toEqual([
      ['red', 'blue'],
      ['blue', 'red'],
    ]);
    expect(result.current.currentColor).toBe('red');
    expect(result.current.floodedCells).toEqual([[0, 0]]);
    expect(result.current.progress).toBe(25);
    expect(result.current.movesLeft).toBe(3);
    expect(result.current.movesUsed).toBe(0);
    expect(result.current.status).toBe('playing');
  });

  it('tracks moves, progress, and a win', () => {
    const random = createRandom([0, 0.9, 0.9, 0]);
    const { result } = renderHook(() => useColorFlood(difficulty, random));

    act(() => {
      result.current.flood('red');
    });

    expect(result.current.movesUsed).toBe(0);

    act(() => {
      result.current.flood('blue');
    });

    expect(result.current.board).toEqual([
      ['blue', 'blue'],
      ['blue', 'red'],
    ]);
    expect(result.current.currentColor).toBe('blue');
    expect(result.current.floodedCells).toHaveLength(3);
    expect(result.current.progress).toBe(75);
    expect(result.current.movesLeft).toBe(2);
    expect(result.current.movesUsed).toBe(1);
    expect(result.current.status).toBe('playing');

    act(() => {
      result.current.flood('red');
    });

    expect(result.current.progress).toBe(100);
    expect(result.current.movesLeft).toBe(1);
    expect(result.current.movesUsed).toBe(2);
    expect(result.current.status).toBe('won');

    const finishedBoard = result.current.board;

    act(() => {
      result.current.flood('blue');
    });

    expect(result.current.board).toBe(finishedBoard);
    expect(result.current.status).toBe('won');
  });

  it('starts a fresh game', () => {
    const random = createRandom([0, 0.9, 0.9, 0, 0.9, 0, 0, 0.9]);
    const { result } = renderHook(() => useColorFlood(difficulty, random));

    act(() => {
      result.current.flood('blue');
      result.current.flood('red');
    });

    expect(result.current.status).toBe('won');

    act(() => {
      result.current.newGame();
    });

    expect(result.current.board).toEqual([
      ['blue', 'red'],
      ['red', 'blue'],
    ]);
    expect(result.current.progress).toBe(25);
    expect(result.current.movesLeft).toBe(3);
    expect(result.current.movesUsed).toBe(0);
    expect(result.current.status).toBe('playing');
  });

  it('loses when the move limit is reached', () => {
    const random = createRandom([0, 0.9, 0.9, 0]);
    const { result } = renderHook(() =>
      useColorFlood({ ...difficulty, moveLimit: 1 }, random),
    );

    act(() => {
      result.current.flood('blue');
    });

    expect(result.current.progress).toBe(75);
    expect(result.current.movesLeft).toBe(0);
    expect(result.current.movesUsed).toBe(1);
    expect(result.current.status).toBe('lost');
  });
});
