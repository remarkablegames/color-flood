import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { DifficultyPicker } from '.';

describe('DifficultyPicker component', () => {
  it('shows the active difficulty and reports changes', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<DifficultyPicker onChange={onChange} value="normal" />);

    expect(screen.getByRole('button', { name: 'Normal' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Easy' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );

    await user.click(screen.getByRole('button', { name: 'Hard' }));

    expect(onChange).toHaveBeenCalledWith('hard');
  });
});
