import styles from './table.module.css';

export function Separator({ colSpan }: { colSpan: number }) {
  return (
    <tbody className={styles['separator']}>
      <tr aria-hidden="true">
        <td colSpan={colSpan} />
      </tr>
    </tbody>
  );
}
