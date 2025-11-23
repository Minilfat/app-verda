import { Fragment, useCallback, useState } from 'react';
import { TableRow } from './TableRow';
import { Separator } from './Separator';

import styles from './table.module.css';
import { cn } from '../../utils/cn';

export type Column<K extends string = string> = {
  key: K;
  label: string;
};

export type Row<K extends string = string> = {
  id: string;
  cells: Record<K, React.ReactNode>;
  details?: React.ReactNode;
};

export type TableProps<K extends string> = {
  columns: Column<K>[];
  rows: Row<K>[];
  className?: string;
};

function Table<K extends string>({ columns, rows, className }: TableProps<K>) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleRow = useCallback(
    (id: string) => () => {
      setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
    },
    [],
  );

  return (
    <table className={cn(styles['table'], className)}>
      <thead>
        <tr className={styles['header-row']}>
          <th />
          {columns.map((col) => (
            <th key={col.key} scope="col">
              {col.label}
            </th>
          ))}
        </tr>
      </thead>

      <Separator colSpan={columns.length + 1} />

      {rows.map((row, i) => {
        const isExpanded = expanded[row.id] ?? false;
        const cells = columns.map((col) => ({ column: col.label, content: row.cells[col.key] }));

        return (
          <Fragment key={row.id}>
            <TableRow
              id={row.id}
              expanded={isExpanded}
              toggleExpanded={toggleRow(row.id)}
              cells={cells}
              details={row.details}
            />
            {i < rows.length - 1 && <Separator colSpan={columns.length + 1} />}
          </Fragment>
        );
      })}
    </table>
  );
}

export default Table;
