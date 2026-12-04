import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { App } from '.';

describe('App component', () => {
  it('renders the default game', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Color Flood' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/14 × 14 grid · 6 colors · 25 moves/),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Normal' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByTestId('moves-left')).toHaveTextContent('25');
    expect(screen.getAllByRole('button', { name: /^Flood with/ })).toHaveLength(
      6,
    );

    const board = screen.getByRole('img', { name: /^Game board/ });
    expect(board.querySelectorAll('[data-color]')).toHaveLength(196);
  });

  it('starts a new game when the difficulty changes', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Easy' }));

    expect(
      screen.getByText(/10 × 10 grid · 5 colors · 20 moves/),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Easy' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByTestId('moves-left')).toHaveTextContent('20');
    expect(screen.getAllByRole('button', { name: /^Flood with/ })).toHaveLength(
      5,
    );

    const board = screen.getByRole('img', { name: /^Game board/ });
    expect(board.querySelectorAll('[data-color]')).toHaveLength(100);
  });
});
