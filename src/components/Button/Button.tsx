import type { ButtonHTMLAttributes } from 'react';
import { hover, select } from 'websfx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'base' | 'gradient' | 'outline' | 'pill';
  size?: 'sm' | 'base';
  ariaPressed?: boolean;
  fullWidth?: boolean;
  startIcon?: React.ReactNode;
}

const VARIANT_CLASSES = {
  base: 'rounded-xl bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700',
  gradient:
    'rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-indigo-500/25 hover:from-sky-400 hover:to-indigo-400 active:from-sky-600 active:to-indigo-600 dark:shadow-indigo-950/40',
  outline:
    'rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700',
  pill: 'rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white',
};

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-sm',
  base: 'px-4 py-3 text-base',
};

export function Button({
  className,
  children,
  variant = 'base',
  size = 'base',
  ariaPressed,
  fullWidth,
  startIcon,
  disabled,
  onClick,
  onMouseEnter,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-semibold transition focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-40';

  const classes = [
    base,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && 'w-full',
    ariaPressed &&
      'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      {...props}
      disabled={disabled}
      aria-pressed={ariaPressed}
      className={classes}
      onClick={(event) => {
        select();
        onClick?.(event);
      }}
      onMouseEnter={(event) => {
        hover();
        onMouseEnter?.(event);
      }}
    >
      {startIcon && (
        <span aria-hidden="true" className="mr-px shrink-0">
          {startIcon}
        </span>
      )}
      {children}
    </button>
  );
}
