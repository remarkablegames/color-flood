import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { GamePhase } from 'src/types/game';

import { GameStatus } from '.';

function renderStatus(status: GamePhase) {
  render(
    <GameStatus
      movesUsed={3}
      onNewGame={vi.fn()}
      progress={82}
      status={status}
    />,
  );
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
      screen.getByText('Out of moves — 82% flooded. Try again!'),
    ).toBeInTheDocument();
  });

  it('starts a new game', async () => {
    const user = userEvent.setup();
    const onNewGame = vi.fn();

    render(
      <GameStatus
        movesUsed={0}
        onNewGame={onNewGame}
        progress={25}
        status="playing"
      />,
    );

    await user.click(screen.getByRole('button', { name: 'New game' }));

    expect(onNewGame).toHaveBeenCalledOnce();
  });
});
