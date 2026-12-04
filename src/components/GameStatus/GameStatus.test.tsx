import { render, screen } from '@testing-library/react';
import type { GamePhase } from 'src/types/game';

import { GameStatus } from '.';

function renderStatus(status: GamePhase) {
  render(<GameStatus movesUsed={3} progress={82} status={status} />);
}

describe('GameStatus component', () => {
  it('shows instructions while playing', () => {
    renderStatus('playing');

    expect(
      screen.getByText('Pick a color to flood the board.'),
    ).toBeInTheDocument();
  });

  it('celebrates a win', () => {
    renderStatus('won');

    expect(
      screen.getByText('🎉 You flooded the board in 3 moves!'),
    ).toBeInTheDocument();
  });

  it('shows the result of a loss', () => {
    renderStatus('lost');

    expect(
      screen.getByText('Out of moves — 82% flooded. Try again from the menu.'),
    ).toBeInTheDocument();
  });
});
