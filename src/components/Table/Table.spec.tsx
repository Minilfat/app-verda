import { describe, expect, it } from 'vitest';
import { screen, render } from '@testing-library/react';
import useEvent from '@testing-library/user-event';

import DataTable, { type Column, type Row } from './Table';

const columns: Column<'a' | 'b'>[] = [
  { key: 'a', label: 'Name' },
  { key: 'b', label: 'Age' },
];

const rows: Row<'a' | 'b'>[] = [
  {
    id: 'r1',
    cells: {
      a: 'Cell content 1',
      b: 'Cell content 2',
    },
    details: 'More info about row 1...',
  },
];

describe('DataTable', () => {
  it('toggles row by click', async () => {
    render(<DataTable columns={columns} rows={rows} />);

    expect(screen.queryByRole('row', { name: /more info about row 1.../i })).toBeNull();
    const user = useEvent.setup();
    await user.click(screen.getByRole('button', { name: /toggle row r1/i }));
    expect(screen.getByRole('row', { name: /more info about row 1.../i })).toBeInTheDocument();
  });

  it('toggles row by keyboard', async () => {
    render(<DataTable columns={columns} rows={rows} />);

    expect(screen.queryByRole('row', { name: /more info about row 1.../i })).toBeNull();
    const user = useEvent.setup();
    await user.tab();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('row', { name: /more info about row 1.../i })).toBeInTheDocument();
  });
});
