import { DIFFICULTIES } from 'src/config/game';
import type { DifficultyId } from 'src/types/game';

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
          <button
            aria-pressed={difficulty.id === value}
            className={`flex-1 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
              difficulty.id === value
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
            key={difficulty.id}
            onClick={() => {
              onChange(difficulty.id);
            }}
            type="button"
          >
            {difficulty.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
