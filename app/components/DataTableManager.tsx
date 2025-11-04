'use client';

import { Box, Card, CardContent, Typography } from '@mui/material';
import { DataTableToolbar } from './DataTableToolbar';
import { DataTableView } from './DataTableView';

export function DataTableManager() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Dynamic Data Table Manager
      </Typography>
      <Card>
        <CardContent>
          <DataTableToolbar />
          <DataTableView />
        </CardContent>
      </Card>
    </Box>
  );
}