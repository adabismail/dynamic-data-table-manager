'use client';
import { useTableData } from '@/app/hooks/useTableData';
import { Column } from '@/app/store/types';
import { useState } from 'react';
import {
  Button, Dialog, DialogActions, DialogContent, DialogTitle,
  FormGroup, FormControlLabel, Checkbox, TextField, Box,
} from '@mui/material';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/app/store/store';
import { toggleColumnVisibility, addNewColumn } from '@/app/store/slices/tableSlice';

interface IFormInput {
  newColumnName: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
}

export function ManageColumnsModal({ open, onClose }: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const { allColumns } = useTableData(); // Use our hook
  const { register, handleSubmit, reset } = useForm<IFormInput>();

  const handleToggle = (columnId: string) => {
    dispatch(toggleColumnVisibility(columnId));
  };

  const onSubmit: SubmitHandler<IFormInput> = (data) => {
    const newId = data.newColumnName.toLowerCase().replace(/\s/g, '_');
    if (newId && data.newColumnName) {
      dispatch(addNewColumn({ id: newId, label: data.newColumnName }));
      reset();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        <DialogContent dividers>
          <FormGroup>
            {allColumns.map((col) => (
              <FormControlLabel
                key={col.id}
                control={
                  <Checkbox
                    checked={col.isVisible}
                    onChange={() => handleToggle(col.id)}
                  />
                }
                label={col.label}
              />
            ))}
          </FormGroup>
        </DialogContent>
        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          sx={{ mt: 2, p: 2, border: '1px solid grey', borderRadius: 1 }}
        >
          <TextField
            label="New Column Name"
            variant="outlined"
            size="small"
            fullWidth
            {...register('newColumnName', { required: true })}
          />
          <Button type="submit" variant="contained" sx={{ mt: 1 }}>
            Add Column
          </Button>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}