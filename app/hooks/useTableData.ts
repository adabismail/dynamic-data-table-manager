import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/store/store';
import { RowData } from '@/app/store/types';

// A simple utility for stable sorting
function stableSort<T>(array: T[], comparator: (a: T, b: T) => number) {
  const stabilizedThis = array.map((el, index) => [el, index] as [T, number]);
  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1]; // Fallback to original index
  });
  return stabilizedThis.map((el) => el[0]);
}

// A simple descending comparator
function getComparator(
  order: 'asc' | 'desc',
  orderBy: string
): (a: RowData, b: RowData) => number {
  return order === 'desc'
    ? (a, b) => (b[orderBy] < a[orderBy] ? -1 : 1)
    : (a, b) => (a[orderBy] < b[orderBy] ? -1 : 1);
}

export const useTableData = () => {
  // 1. Get all raw data and settings from Redux
  const { initialData, globalSearch, sorting, pagination, columns } = useSelector(
    (state: RootState) => state.table
  );

  // 2. Get the list of *currently visible* column IDs
  const visibleColumnIds = useMemo(
    () => columns.filter((c) => c.isVisible).map((c) => c.id),
    [columns]
  );

  // 3. Memoize the filtered data
  const filteredData = useMemo(() => {
    if (!globalSearch) return initialData;
    
    const lowerCaseSearch = globalSearch.toLowerCase();
    
    return initialData.filter((row) =>
      // Only search in visible columns
      visibleColumnIds.some((colId) =>
        String(row[colId]).toLowerCase().includes(lowerCaseSearch)
      )
    );
  }, [initialData, globalSearch, visibleColumnIds]);

  // 4. Memoize the sorted data
  const sortedData = useMemo(() => {
    return stableSort(filteredData, getComparator(sorting.order, sorting.field));
  }, [filteredData, sorting]);

  // 5. Memoize the paginated data
  const paginatedData = useMemo(() => {
    const { page, rowsPerPage } = pagination;
    return sortedData.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
    );
  }, [sortedData, pagination]);

  return {
    paginatedData,       // The rows to render on the current page
    totalCount: filteredData.length, // Total count for pagination component
    visibleColumns: columns.filter((c) => c.isVisible), // Columns to render
    allColumns: columns, // All columns (for the modal)
    sortedData,          // All sorted/filtered data (for export)
  };
};