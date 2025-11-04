'use client';

import {
  Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TableSortLabel, TablePagination,
  IconButton, Box,
} from '@mui/material';
import { Delete, Edit, Save, Cancel } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/app/store/store';
import { useTableData } from '@/app/hooks/useTableData';
import {
  setSorting,
  setPagination,
  deleteRow,
  setEditingRowId,
} from '@/app/store/slices/tableSlice';

export function DataTableView() {
  const dispatch = useDispatch<AppDispatch>();
  const { sorting, pagination, editingRowId } = useSelector(
    (state: RootState) => state.table
  );

  const { paginatedData, totalCount, visibleColumns } = useTableData();

  const handleSortRequest = (field: string) => {
    dispatch(setSorting({ field }));
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    dispatch(setPagination({ page: newPage }));
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setPagination({ rowsPerPage: parseInt(event.target.value, 10) }));
  };
  
  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this row?')) {
      dispatch(deleteRow(id));
    }
  }
  
  const handleEdit = (id: string) => {
    dispatch(setEditingRowId(id));
  }
  
  const handleCancelEdit = () => {
    dispatch(setEditingRowId(null));
  }
  
  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer sx={{ maxHeight: 'calc(100vh - 250px)' }}>
        <Table stickyHeader aria-label="dynamic data table">
          <TableHead>
            <TableRow>
              {/* --- FIX ---
                Combine the mapped columns and the actions column into a single array
                to prevent whitespace nodes from being children of <TableRow>.
              */}
              {[
                ...visibleColumns.map((col) => (
                  <TableCell
                    key={col.id}
                    sortDirection={sorting.field === col.id ? sorting.order : false}
                  >
                    <TableSortLabel
                      active={sorting.field === col.id}
                      direction={sorting.field === col.id ? sorting.order : 'asc'}
                      onClick={() => handleSortRequest(col.id)}
                    >
                      {col.label}
                    </TableSortLabel>
                  </TableCell>
                )),
                <TableCell key="actions-header">Actions</TableCell> // Added key
              ]}
              {/* --- END FIX --- */}
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map((row) => (
              <TableRow hover tabIndex={-1} key={row.id}>
                {/* --- FIX ---
                  Same fix applied to the table body rows.
                  All cells are now in a single array.
                */}
                {[
                  ...visibleColumns.map((col) => (
                    <TableCell key={col.id}>
                      {editingRowId === row.id ? (
                        `Editing ${col.label}...` // Placeholder
                      ) : (
                        String(row[col.id])
                      )}
                    </TableCell>
                  )),
                  <TableCell key="actions-cell"> {/* Added key */}
                    {editingRowId === row.id ? (
                      <Box>
                        <IconButton size="small" onClick={() => {/* TODO */}}>
                          <Save />
                        </IconButton>
                        <IconButton size="small" onClick={handleCancelEdit}>
                          <Cancel />
                        </IconButton>
                      </Box>
                    ) : (
                      <Box>
                        <IconButton size="small" onClick={() => handleEdit(row.id)}>
                          <Edit />
                        </IconButton>
                        <IconButton size="small" onClick={() => handleDelete(row.id)}>
                          <Delete />
                        </IconButton>
                      </Box>
                    )}
                  </TableCell>
                ]}
                {/* --- END FIX --- */}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 50]}
        component="div"
        count={totalCount}
        rowsPerPage={pagination.rowsPerPage}
        page={pagination.page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}