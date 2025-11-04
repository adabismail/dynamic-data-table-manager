'use client';

import { useDispatch, useSelector } from 'react-redux';
import { IconButton } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { RootState, AppDispatch } from '@/app/store/store';
import { toggleTheme } from '@/app/store/slices/uiSlice';

export function ThemeToggleButton() {
  const dispatch = useDispatch<AppDispatch>();
  const themeMode = useSelector((state: RootState) => state.ui.themeMode);

  return (
    <IconButton sx={{ ml: 1 }} onClick={() => dispatch(toggleTheme())} color="inherit">
      {themeMode === 'dark' ? <Brightness7 /> : <Brightness4 />}
    </IconButton>
  );
}