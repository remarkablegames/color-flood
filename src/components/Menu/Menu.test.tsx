import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DEFAULT_DIFFICULTY } from 'src/config/game';

import { Menu } from '.';

describe('Menu component', () => {
  it('changes difficulty and starts a new game', async () => {
    const user = userEvent.setup();
    const onChangeDifficulty = vi.fn();
    const onStart = vi.fn();

    render(
      <Menu
        difficulty={DEFAULT_DIFFICULTY}
        onChangeDifficulty={onChangeDifficulty}
        onStart={onStart}
      />,
    );

    expect(
      screen.getByRole('heading', { level: 2, name: 'New game' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Difficulty', { selector: 'p' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/14 × 14 grid · 6 colors · 25 moves/),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Normal' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await user.click(screen.getByRole('button', { name: 'Hard' }));

    expect(onChangeDifficulty).toHaveBeenCalledWith('hard');

    await user.click(screen.getByRole('button', { name: 'New game' }));

    expect(onStart).toHaveBeenCalledOnce();
  });
});
