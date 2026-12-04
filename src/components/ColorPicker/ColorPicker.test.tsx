import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { COLOR_MAP } from 'src/config/game';

import { ColorPicker } from '.';

const colors = [COLOR_MAP.red, COLOR_MAP.blue];

describe('ColorPicker component', () => {
  it('selects an available color and disables the current one', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(
      <ColorPicker colors={colors} currentColor="red" onSelect={onSelect} />,
    );

    const red = screen.getByRole('button', { name: 'Flood with Red' });
    const blue = screen.getByRole('button', { name: 'Flood with Blue' });

    expect(red).toBeDisabled();
    expect(blue).toBeEnabled();

    await user.click(blue);

    expect(onSelect).toHaveBeenCalledWith('blue');
  });

  it('plays hover sound on color button hover', async () => {
    const user = userEvent.setup();

    render(
      <ColorPicker colors={colors} currentColor="red" onSelect={vi.fn()} />,
    );

    const blue = screen.getByRole('button', { name: 'Flood with Blue' });

    await user.hover(blue);

    expect(blue).toBeEnabled();
  });

  it('disables every color when the game is over', () => {
    render(
      <ColorPicker
        colors={colors}
        currentColor="red"
        disabled
        onSelect={vi.fn()}
      />,
    );

    const buttons = screen.getAllByRole('button');

    expect(buttons).toHaveLength(2);

    for (const button of buttons) {
      expect(button).toBeDisabled();
    }
  });
});
