import { render } from '@testing-library/react';
import confetti from 'canvas-confetti';
import type { GamePhase } from 'src/types/game';

import { Confetti } from '.';

const mockConfetti = vi.mocked(confetti);

vi.mock('canvas-confetti');

function renderStatus(status: GamePhase) {
  return render(<Confetti status={status} />);
}

describe('Confetti', () => {
  beforeEach(() => {
    mockConfetti.mockClear();
    mockConfetti.reset.mockClear();
  });

  it('fires confetti once when the game is won', () => {
    renderStatus('won');
    expect(mockConfetti).toHaveBeenCalledTimes(1);
  });

  it('does not fire confetti when the game is lost', () => {
    renderStatus('lost');
    expect(mockConfetti).not.toHaveBeenCalled();
  });

  it('does not refire confetti while still won', () => {
    const { rerender } = renderStatus('won');
    expect(mockConfetti).toHaveBeenCalledTimes(1);
    rerender(<Confetti status="won" />);
    expect(mockConfetti).toHaveBeenCalledTimes(1);
  });

  it('fires confetti again after a restart', () => {
    const { rerender } = renderStatus('playing');
    rerender(<Confetti status="won" />);
    expect(mockConfetti).toHaveBeenCalledTimes(1);
    rerender(<Confetti status="playing" />);
    rerender(<Confetti status="won" />);
    expect(mockConfetti).toHaveBeenCalledTimes(2);
  });

  it('skips confetti under reduced motion', () => {
    const spy = vi
      .spyOn(window, 'matchMedia')
      .mockImplementation(() => ({ matches: true }) as MediaQueryList);
    try {
      renderStatus('won');
      expect(mockConfetti).not.toHaveBeenCalled();
    } finally {
      spy.mockRestore();
    }
  });
});
