'use client';

import { useState } from 'react';
import {
  Box, Button, TextField, InputAdornment, Typography, Alert,
} from '@mui/material';
import {
  Search, UploadFile, Download, ViewColumn,
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/app/store/store';
import { setGlobalSearch, setDataAndColumns } from '@/app/store/slices/tableSlice';
import { useTableData } from '@/app/hooks/useTableData';
import { ThemeToggleButton } from './ThemeToggleButton';
import { ManageColumnsModal } from './ManageColumnsModal';
import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import { RowData } from '../store/types';

export function DataTableToolbar() {
  const dispatch = useDispatch<AppDispatch>();
  const globalSearch = useSelector((state: RootState) => state.table.globalSearch);
  const { sortedData, visibleColumns } = useTableData(); // Get data for export

  const [manageColsOpen, setManageColsOpen] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setGlobalSearch(event.target.value));
  };

  const handleExport = () => {
    // 1. Get only the visible column IDs and labels
    const visibleColumnIds = visibleColumns.map((c) => c.id);
    const visibleColumnLabels = visibleColumns.map((c) => c.label);

    // 2. Map the filtered/sorted data to include only visible columns
    const dataToExport = sortedData.map((row) => {
      const newRow: { [key: string]: any } = {};
      visibleColumnIds.forEach((id) => {
        newRow[id] = row[id];
      });
      return newRow;
    });

    // 3. Convert to CSV
    const csv = Papa.unparse(dataToExport, {
      columns: visibleColumnIds, // Use IDs for data mapping
      header: true, // Use custom headers
    });
    
    // Hacky but effective way to replace IDs with Labels in the header row
    const csvLines = csv.split('\n');
    csvLines[0] = visibleColumnLabels.join(',');
    const finalCsv = csvLines.join('\n');

    // 4. Trigger download
    const blob = new Blob([finalCsv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'table-export.csv');
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImportError(null);
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          if (results.errors.length) {
            setImportError(`Error parsing CSV: ${results.errors[0].message}`);
            return;
          }
          if (results.data.length > 0 && results.meta.fields) {
            dispatch(setDataAndColumns({
              data: results.data as RowData[],
              fields: results.meta.fields,
            }));
          } else {
            setImportError('CSV file is empty or headers are missing.');
          }
        },
        error: (err) => {
          setImportError(`Error: ${err.message}`);
        },
      });
      // Reset file input
      event.target.value = '';
    }
  };

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2,
          p: 2,
        }}
      >
        <TextField
          variant="outlined"
          size="small"
          placeholder="Search all fields..."
          value={globalSearch}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button
            variant="outlined"
            component="label"
            startIcon={<UploadFile />}
          >
            Import CSV
            <input type="file" accept=".csv" hidden onChange={handleImport} />
          </Button>
          <Button
            variant="outlined"
            startIcon={<Download />}
            onClick={handleExport}
          >
            Export CSV
          </Button>
          <Button
            variant="outlined"
            startIcon={<ViewColumn />}
            onClick={() => setManageColsOpen(true)}
          >
            Manage Columns
          </Button>
          <ThemeToggleButton />
        </Box>
      </Box>
      {importError && (
        <Alert severity="error" onClose={() => setImportError(null)} sx={{ m: 2 }}>
          {importError}
        </Alert>
      )}
      <ManageColumnsModal
        open={manageColsOpen}
        onClose={() => setManageColsOpen(false)}
      />
    </>
  );
}