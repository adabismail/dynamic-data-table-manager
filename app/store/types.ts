// Define the shape of a single column
export interface Column {
  id: string;      // e.g., 'name', 'email', 'department'
  label: string;   // e.g., 'Name', 'Email', 'Department'
  isVisible: boolean;
}

// Define the shape of a single row of data
// Using [key: string]: any to allow for dynamic columns
export interface RowData {
  id: string; // We must have a unique ID for each row
  [key: string]: any;
}

// Define the shape of our table's state
export interface TableState {
  initialData: RowData[]; // The original, unfiltered/unsorted data
  columns: Column[];
  globalSearch: string;
  pagination: {
    page: number; // zero-based index
    rowsPerPage: number;
  };
  sorting: {
    field: string;
    order: 'asc' | 'desc';
  };
  // Bonus feature states
  editingRowId: string | null;
}

// Define the shape of our UI state (for theme toggling)
export interface UiState {
  themeMode: 'light' | 'dark';
}