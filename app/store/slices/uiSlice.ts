import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UiState } from '../types';

const initialState: UiState = {
  themeMode: 'light',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
    },
  },
});

export const { toggleTheme } = uiSlice.actions;
export default uiSlice.reducer;