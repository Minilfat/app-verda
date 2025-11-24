import { isValidElement, type ReactNode } from 'react';
import styles from './row.module.css';
import { cn } from '../../utils/cn';

type TableRowProps = {
  id: string;
  cells: { column: string; content: ReactNode }[];
  details?: ReactNode;
  expanded: boolean;
  toggleExpanded: () => void;
};

export function TableRow({ cells, details, expanded, toggleExpanded, id }: TableRowProps) {
  const hasDetails = isRenderable(details);

  const handleToggle = () => {
    if (hasDetails) {
      toggleExpanded();
    }
  };

  const handleOnClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleToggle();
  };

  return (
    <tbody
      key={id}
      className={cn(styles['row-group'], hasDetails && styles['has-details'])}
      aria-expanded={expanded}
    >
      <tr className={styles['row-main']} onClick={handleToggle}>
        <td>
          <button
            aria-expanded={expanded}
            aria-label={`Toggle row ${id}`}
            aria-controls={`${id}-details`}
            onClick={handleOnClick}
            className={styles['row-toggle']}
          >
            {'>'}
          </button>
        </td>

        {cells.map((cell, i) => (
          <td key={`${id}-row-${i}-cell`}>
            <span className={styles['column-header']}>{cell.column}</span>
            {cell.content}
          </td>
        ))}
      </tr>

      {expanded && hasDetails && (
        <tr id={`${id}-details`} className={styles['row-details']}>
          <td colSpan={Object.keys(cells).length + 1}>{details}</td>
        </tr>
      )}
    </tbody>
  );
}

function isRenderable(node: React.ReactNode): boolean {
  return (
    node !== null ||
    node !== undefined ||
    typeof node === 'string' ||
    typeof node === 'number' ||
    isValidElement(node)
  );
}
