import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from './storage'; // Our safe storage
import tableReducer from './slices/tableSlice';
import uiReducer from './slices/uiSlice';

// Combine all our reducers
const rootReducer = combineReducers({
  table: tableReducer,
  ui: uiReducer,
});

// We want to persist the 'ui' slice (theme)
// and *only* the 'columns' part of the 'table' slice.
const persistConfig = {
  key: 'root',
  storage,
  // Whitelist which reducers to persist
  whitelist: ['ui'],
};

// We need a custom persist config for the 'table' slice
const tablePersistConfig = {
  key: 'table',
  storage,
  // Whitelist only the 'columns' field
  whitelist: ['columns'],
};

// Create a persisted reducer for 'table'
const persistedTableReducer = persistReducer(tablePersistConfig, tableReducer);

// Create a new root reducer with the persisted table reducer
const persistedRootReducer = combineReducers({
  table: persistedTableReducer,
  ui: persistReducer({ key: 'ui', storage, whitelist: ['themeMode'] }, uiReducer),
});

export const store = configureStore({
  reducer: persistedRootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for redux-persist
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;