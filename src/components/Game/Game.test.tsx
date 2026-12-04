import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Difficulty } from 'src/types/game';

import { Game } from '.';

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

describe('Game component', () => {
  it('plays to a win', async () => {
    const user = userEvent.setup();
    const random = createRandom([0, 0.9, 0.9, 0]);

    render(<Game difficulty={difficulty} random={random} />);

    expect(screen.getByLabelText('Moves left')).toHaveTextContent('3');
    expect(screen.getByLabelText('Flooded')).toHaveTextContent('25%');
    expect(
      screen.getByRole('button', { name: 'Flood with Red' }),
    ).toBeDisabled();
    expect(
      screen.getByRole('button', { name: 'Flood with Blue' }),
    ).toBeEnabled();
    expect(
      screen.getByText('Pick a color to flood the board.'),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Flood with Blue' }));

    expect(screen.getByLabelText('Moves left')).toHaveTextContent('2');
    expect(screen.getByLabelText('Flooded')).toHaveTextContent('75%');

    await user.click(screen.getByRole('button', { name: 'Flood with Red' }));

    expect(screen.getByLabelText('Moves left')).toHaveTextContent('1');
    expect(screen.getByLabelText('Flooded')).toHaveTextContent('100%');
    expect(
      screen.getByText('🎉 You flooded the board in 2 moves!'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Flood with Blue' }),
    ).toBeDisabled();
  });

  it('loses when the move limit is reached', async () => {
    const user = userEvent.setup();
    const random = createRandom([0, 0.9, 0.9, 0]);

    render(
      <Game difficulty={{ ...difficulty, moveLimit: 1 }} random={random} />,
    );

    await user.click(screen.getByRole('button', { name: 'Flood with Blue' }));

    expect(screen.getByLabelText('Moves left')).toHaveTextContent('0');
    expect(
      screen.getByText('Out of moves — 75% flooded. Try again from the menu.'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Flood with Blue' }),
    ).toBeDisabled();
  });
});
