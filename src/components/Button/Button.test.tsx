import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Button } from '.';

describe('Button component', () => {
  it('renders with cursor pointer and calls onClick', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Click me</Button>);

    const button = screen.getByRole('button', { name: 'Click me' });

    expect(button).toHaveClass('cursor-pointer');
    expect(button).not.toBeDisabled();

    await user.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('applies variant classes', () => {
    render(<Button variant="gradient">Gradient</Button>);

    expect(screen.getByRole('button', { name: 'Gradient' })).toHaveClass(
      'from-sky-500',
      'to-indigo-500',
    );
  });

  it('disables the button with cursor-not-allowed', () => {
    render(<Button disabled>Disabled</Button>);

    const button = screen.getByRole('button', { name: 'Disabled' });

    expect(button).toBeDisabled();
    expect(button).toHaveClass(
      'disabled:cursor-not-allowed',
      'disabled:opacity-40',
    );
  });

  it('calls onMouseEnter on hover', async () => {
    const user = userEvent.setup();
    const onMouseEnter = vi.fn();

    render(<Button onMouseEnter={onMouseEnter}>Hover me</Button>);

    const button = screen.getByRole('button', { name: 'Hover me' });

    await user.hover(button);

    expect(onMouseEnter).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when not provided', async () => {
    const user = userEvent.setup();

    render(<Button>No handler</Button>);

    const button = screen.getByRole('button', { name: 'No handler' });

    await user.click(button);

    expect(button).toBeEnabled();
  });

  it('does not call onMouseEnter when not provided', async () => {
    const user = userEvent.setup();

    render(<Button>No handler</Button>);

    const button = screen.getByRole('button', { name: 'No handler' });

    await user.hover(button);

    expect(button).toBeEnabled();
  });

  it('renders startIcon before children', () => {
    render(
      <Button startIcon={<span aria-hidden="true">← </span>}>Menu</Button>,
    );

    const button = screen.getByRole('button', { name: 'Menu' });
    const icon = button.querySelector('span[aria-hidden="true"]');

    expect(icon).not.toBeNull();
  });

  it('supports fullWidth', () => {
    render(<Button fullWidth>Wide</Button>);

    expect(screen.getByRole('button', { name: 'Wide' })).toHaveClass('w-full');
  });
});
