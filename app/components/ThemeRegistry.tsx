'use client';

import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/store/store';
import { getDesignTokens } from '@/app/lib/theme';

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  // Get the current theme mode from our Redux store
  const themeMode = useSelector((state: RootState) => state.ui.themeMode);

  // Create a theme instance based on the theme mode
  const theme = React.useMemo(() => createTheme(getDesignTokens(themeMode)), [themeMode]);

  return (
    <ThemeProvider theme={theme}>
      {/* CssBaseline kickstarts an elegant, consistent, and simple baseline to build upon. */}
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}