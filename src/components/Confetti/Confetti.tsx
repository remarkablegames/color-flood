import confetti from 'canvas-confetti';
import { useEffect, useRef } from 'react';
import type { GamePhase } from 'src/types/game';

interface ConfettiProps {
  status: GamePhase;
}

export function Confetti({ status }: ConfettiProps) {
  const hasFired = useRef(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof matchMedia === 'function' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (status === 'playing') {
      hasFired.current = false;
      confetti.reset();
      return;
    }

    if (prefersReducedMotion || hasFired.current) {
      return;
    }

    if (status === 'won') {
      hasFired.current = true;
      void confetti({
        particleCount: 120,
        spread: 70,
        origin: { x: 0.5, y: 0.55 },
      });
    }
  }, [status]);

  return null;
}
