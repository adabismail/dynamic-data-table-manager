import { createSlice, PayloadAction, nanoid } from '@reduxjs/toolkit';
import { TableState, RowData, Column } from '../types';

function getRandomAge() {
  return Math.floor(Math.random() * (23 - 19 + 1)) + 19;
}

// Default data that would be shown
const defaultData: RowData[] = [
  { id: nanoid(), name: 'Adab Ismail', email: 'adab.ismail@example.com', age: getRandomAge(), role: 'Developer' },
  { id: nanoid(), name: 'Shoaib Malik', email: 'shoaib.malik@example.com', age: getRandomAge(), role: 'Product Manager' },
  { id: nanoid(), name: 'Samee-ul-Haq', email: 'samee-ul.haq@example.com', age: getRandomAge(), role: 'Lead Engineer' },
  { id: nanoid(), name: 'Zaid Wani', email: 'zaid.wani@example.com', age: getRandomAge(), role: 'UX Designer' },
  { id: nanoid(), name: 'Sheikh Khalif', email: 'sheikh.khalif@example.com', age: getRandomAge(), role: 'QA Tester' },
  { id: nanoid(), name: 'Ananya Joshi', email: 'ananya.joshi@example.com', age: getRandomAge(), role: 'Data Scientist' },
  { id: nanoid(), name: 'Adeeb Malik', email: 'adeeb.malik@example.com', age: getRandomAge(), role: 'Architect' },
  { id: nanoid(), name: 'Aditya Rajput', email: 'aditya.rajput@example.com', age: getRandomAge(), role: 'Marketing Head' },
  { id: nanoid(), name: 'Ansh Jasrotia', email: 'ansh.jasrotia@example.com', age: getRandomAge(), role: 'DevOps Engineer' },
  { id: nanoid(), name: 'Zara Khan', email: 'zara.khan@example.com', age: getRandomAge(), role: 'HR Manager' },
  { id: nanoid(), name: 'Hatim Manzoor', email: 'hatim.manzoor@example.com', age: getRandomAge(), role: 'Intern' },
  { id: nanoid(), name: 'Ishani Bose', email: 'ishani.bose@example.com', age: getRandomAge(), role: 'Finance Analyst' },
];

const defaultColumns: Column[] = [
  { id: 'name', label: 'Name', isVisible: true },
  { id: 'email', label: 'Email', isVisible: true },
  { id: 'age', label: 'Age', isVisible: true },
  { id: 'role', label: 'Role', isVisible: true },
];

const initialState: TableState = {
  initialData: defaultData,
  columns: defaultColumns,
  globalSearch: '',
  pagination: {
    page: 0,
    rowsPerPage: 10,
  },
  sorting: {
    field: 'name',
    order: 'asc',
  },
  editingRowId: null,
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    // --- Core Features ---
    setGlobalSearch: (state, action: PayloadAction<string>) => {
      state.globalSearch = action.payload;
      state.pagination.page = 0; // Reset to first page on search
    },
    setSorting: (state, action: PayloadAction<{ field: string }>) => {
      const isAsc = state.sorting.field === action.payload.field && state.sorting.order === 'asc';
      state.sorting.order = isAsc ? 'desc' : 'asc';
      state.sorting.field = action.payload.field;
    },
    setPagination: (state, action: PayloadAction<{ page?: number; rowsPerPage?: number }>) => {
      if (action.payload.page !== undefined) {
        state.pagination.page = action.payload.page;
      }
      if (action.payload.rowsPerPage !== undefined) {
        state.pagination.rowsPerPage = action.payload.rowsPerPage;
        state.pagination.page = 0; // Reset to first page
      }
    },
    // --- Dynamic Columns ---
    toggleColumnVisibility: (state, action: PayloadAction<string>) => {
      const column = state.columns.find(c => c.id === action.payload);
      if (column) {
        column.isVisible = !column.isVisible;
      }
    },
    addNewColumn: (state, action: PayloadAction<{ id: string; label: string }>) => {
      const { id, label } = action.payload;
      if (!state.columns.find(c => c.id === id)) {
        state.columns.push({ id, label, isVisible: true });
        // Add this new field with a default value to all existing data
        state.initialData.forEach(row => {
          row[id] = 'N/A'; // Default value for new column
        });
      }
    },
    // --- Import / Export ---
    setDataAndColumns: (state, action: PayloadAction<{ data: RowData[]; fields: string[] }>) => {
      const newColumns: Column[] = action.payload.fields.map(field => ({
        id: field,
        label: field.charAt(0).toUpperCase() + field.slice(1), // Capitalize
        isVisible: true,
      }));
      const newData: RowData[] = action.payload.data.map(row => ({
        ...row,
        id: nanoid(), // Ensure every imported row gets a unique ID
      }));

      state.columns = newColumns;
      state.initialData = newData;
      state.globalSearch = '';
      state.pagination = { page: 0, rowsPerPage: 10 };
      state.sorting = { field: newColumns[0]?.id || 'id', order: 'asc' };
    },
    // --- Bonus: Row Actions ---
    deleteRow: (state, action: PayloadAction<string>) => {
      state.initialData = state.initialData.filter(row => row.id !== action.payload);
    },
    updateRow: (state, action: PayloadAction<RowData>) => {
      const index = state.initialData.findIndex(row => row.id === action.payload.id);
      if (index !== -1) {
        state.initialData[index] = action.payload;
        state.editingRowId = null; // Exit edit mode
      }
    },
    setEditingRowId: (state, action: PayloadAction<string | null>) => {
      state.editingRowId = action.payload;
    },
  },
});

export const {
  setGlobalSearch,
  setSorting,
  setPagination,
  toggleColumnVisibility,
  addNewColumn,
  setDataAndColumns,
  deleteRow,
  updateRow,
  setEditingRowId,
} = tableSlice.actions;

export default tableSlice.reducer;