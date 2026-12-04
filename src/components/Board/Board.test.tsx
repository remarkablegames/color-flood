import { render, screen } from '@testing-library/react';
import type { Board as BoardGrid, CellCoordinate } from 'src/types/game';

import { Board } from '.';

const board: BoardGrid = [
  ['red', 'blue'],
  ['red', 'red'],
];

const floodedCells: CellCoordinate[] = [
  [0, 0],
  [1, 0],
  [1, 1],
];

describe('Board component', () => {
  it('renders the grid and marks flooded cells', () => {
    render(
      <Board
        board={board}
        floodedCells={floodedCells}
        newlyFloodedCells={[]}
        progress={75}
      />,
    );

    const image = screen.getByRole('img', {
      name: 'Game board, 75% flooded',
    });
    const cells = image.querySelectorAll('[data-color]');

    expect(cells).toHaveLength(4);
    expect(cells[0]).toHaveAttribute('data-color', 'red');
    expect(cells[0]).toHaveAttribute('data-flooded', 'true');
    expect(cells[1]).toHaveAttribute('data-color', 'blue');
    expect(cells[1]).toHaveAttribute('data-flooded', 'false');
    expect(cells[2]).toHaveAttribute('data-flooded', 'true');
    expect(cells[3]).toHaveAttribute('data-flooded', 'true');
  });

  it('accepts newlyFloodedCells without breaking rendering', () => {
    render(
      <Board
        board={board}
        floodedCells={floodedCells}
        newlyFloodedCells={[
          [0, 0],
          [1, 0],
        ]}
        progress={75}
      />,
    );

    const image = screen.getByRole('img', {
      name: 'Game board, 75% flooded',
    });
    const cells = image.querySelectorAll('[data-color]');

    expect(cells).toHaveLength(4);
  });

  it('shows the top-left arrow when showArrow is true', () => {
    render(
      <Board
        board={board}
        floodedCells={floodedCells}
        newlyFloodedCells={[]}
        progress={75}
        showArrow
      />,
    );

    expect(screen.getByLabelText('Start here')).toBeVisible();
  });

  it('hides the top-left arrow when showArrow is false', () => {
    render(
      <Board
        board={board}
        floodedCells={floodedCells}
        newlyFloodedCells={[]}
        progress={75}
      />,
    );

    expect(screen.queryByLabelText('Start here')).not.toBeInTheDocument();
  });
});
