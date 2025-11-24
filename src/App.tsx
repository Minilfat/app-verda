import type { Column, Row } from './components/Table/Table';
import DataTable from './components/Table/Table';

import styles from './app.module.css';

type DataKeys = 'name' | 'age' | 'email' | 'role' | 'five' | 'six' | 'more';

const columns: Column<DataKeys>[] = [
  { key: 'name', label: 'Name' },
  { key: 'age', label: 'Age' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'five', label: 'Five' },
  { key: 'six', label: 'Six' },
  { key: 'more', label: 'More' },
];

const rows: Row<DataKeys>[] = [
  {
    id: 'r1',
    cells: {
      name: 'Cell content 1',
      age: 'Cell content 2',
      email: 'Cell content 3',
      role: 'Cell content 4',
      five: 'Cell content 5',
      six: 'Cell content 6',
      more: 'Cell content 7',
    },
    details: 'More info about row 1...',
  },
  {
    id: 'r2',
    cells: {
      name: 'Another cell content 1',
      age: 'Another cell content 2',
      email: 'Another cell content 3',
      role: 'Another cell content 4',
      five: 'Another cell content 5',
      six: <span style={{ color: 'red' }}>Another cell content 6</span>,
      more: 'Another cell content 7',
    },
    details: 'More info about row 2...',
  },
];

function App() {
  return (
    <div className={styles['table-wrapper']}>
      <DataTable<DataKeys> columns={columns} rows={rows} />
    </div>
  );
}

export default App;
