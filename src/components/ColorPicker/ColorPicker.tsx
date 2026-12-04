import type { Color, ColorId } from 'src/types/game';
import { hover } from 'websfx';

interface ColorPickerProps {
  colors: Color[];
  currentColor: ColorId;
  disabled?: boolean;
  onSelect: (color: ColorId) => void;
}

export function ColorPicker({
  colors,
  currentColor,
  disabled = false,
  onSelect,
}: ColorPickerProps) {
  return (
    <div
      aria-label="Choose a color"
      className="flex flex-wrap justify-center gap-1 sm:gap-2"
      role="group"
    >
      {colors.map((color) => {
        const isCurrent = color.id === currentColor;
        const isDisabled = disabled || isCurrent;
        const stateClassName = disabled
          ? 'cursor-not-allowed opacity-40'
          : isCurrent
            ? ''
            : 'cursor-pointer hover:-translate-y-0.5 hover:bg-slate-100 dark:hover:bg-slate-800';

        return (
          <button
            aria-label={`Flood with ${color.name}`}
            className={`flex w-15 flex-col items-center gap-1.5 rounded-xl px-1 py-1.5 transition focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none sm:w-16 ${stateClassName}`}
            disabled={isDisabled}
            key={color.id}
            onClick={() => {
              onSelect(color.id);
            }}
            onMouseEnter={() => {
              hover();
            }}
            type="button"
          >
            <span
              aria-hidden="true"
              className={`h-9 w-9 rounded-full border border-black/10 shadow-sm sm:h-11 sm:w-11 ${color.swatchClassName} ${
                isCurrent
                  ? 'ring-2 ring-slate-900 ring-offset-2 ring-offset-white dark:ring-white dark:ring-offset-slate-900'
                  : ''
              }`}
            />
            <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              {color.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
