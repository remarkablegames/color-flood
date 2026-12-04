import { DIFFICULTIES } from 'src/config/game';
import type { DifficultyId } from 'src/types/game';

import { Button } from '../Button';

interface DifficultyPickerProps {
  value: DifficultyId;
  onChange: (id: DifficultyId) => void;
}

export function DifficultyPicker({ value, onChange }: DifficultyPickerProps) {
  return (
    <fieldset>
      <legend className="sr-only">Difficulty</legend>
      <div className="flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
        {DIFFICULTIES.map((difficulty) => (
          <Button
            variant="pill"
            size="sm"
            ariaPressed={difficulty.id === value}
            className="flex-1"
            key={difficulty.id}
            onClick={() => {
              onChange(difficulty.id);
            }}
            type="button"
          >
            {difficulty.label}
          </Button>
        ))}
      </div>
    </fieldset>
  );
}
