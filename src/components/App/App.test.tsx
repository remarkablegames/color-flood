import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { App } from '.';

describe('App component', () => {
  it('starts a game with the selected difficulty', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Color Flood' }),
    ).toBeVisible();
    expect(
      screen.getByRole('region', { name: 'Color Flood menu' }),
    ).toBeVisible();
    expect(
      screen.queryByRole('region', { name: 'Color Flood game' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(/14 × 14 grid · 6 colors · 25 moves/),
    ).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Easy' }));

    expect(
      screen.getByText(/10 × 10 grid · 5 colors · 20 moves/),
    ).toBeVisible();
    expect(screen.getByRole('button', { name: 'Easy' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await user.click(screen.getByRole('button', { name: 'New game' }));

    expect(
      screen.getByRole('region', { name: 'Color Flood game' }),
    ).toBeVisible();
    expect(
      screen.queryByRole('region', { name: 'Color Flood menu' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('region', { name: 'Color Flood menu' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { level: 1, name: 'Color Flood' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Flood the board from the top-left/),
    ).not.toBeInTheDocument();
    expect(screen.getByText('Easy')).toBeVisible();
    expect(screen.getByText(/10 × 10/)).toBeVisible();
    expect(screen.getByLabelText('Moves left')).toHaveTextContent('20');
    expect(screen.getAllByRole('button', { name: /^Flood with/ })).toHaveLength(
      5,
    );

    const board = screen.getByRole('img', { name: /^Game board/ });
    expect(board.querySelectorAll('[data-color]')).toHaveLength(100);
  });

  it('returns to the menu and starts a fresh game', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'New game' }));

    const availableColors = screen
      .getAllByRole('button', { name: /^Flood with/ })
      .filter((button) => !button.matches(':disabled'));

    expect(availableColors).toHaveLength(5);

    await user.click(availableColors[0]);

    expect(screen.getByLabelText('Moves left')).toHaveTextContent('24');

    await user.click(screen.getByRole('button', { name: 'Menu' }));

    expect(
      screen.getByRole('region', { name: 'Color Flood menu' }),
    ).toBeVisible();
    expect(
      screen.queryByRole('region', { name: 'Color Flood game' }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'New game' }));

    expect(
      screen.getByRole('region', { name: 'Color Flood game' }),
    ).toBeVisible();
    expect(
      screen.queryByRole('heading', { level: 1, name: 'Color Flood' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Flood the board from the top-left/),
    ).not.toBeInTheDocument();
    expect(screen.getByLabelText('Moves left')).toHaveTextContent('25');
  });

  it('restarts the game', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'New game' }));

    expect(screen.getByLabelText('Moves left')).toHaveTextContent('25');

    const availableColors = screen
      .getAllByRole('button', { name: /^Flood with/ })
      .filter((button) => !button.matches(':disabled'));
    await user.click(availableColors[0]);

    expect(screen.getByLabelText('Moves left')).toHaveTextContent('24');

    await user.click(screen.getByRole('button', { name: 'Restart' }));

    expect(screen.getByLabelText('Moves left')).toHaveTextContent('25');
  });
});
