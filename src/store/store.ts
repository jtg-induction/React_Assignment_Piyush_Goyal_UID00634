import { combineReducers, configureStore } from '@reduxjs/toolkit';

import type { RootState } from './store.type';

export const rootReducer = combineReducers({
    // Temporary placeholder so Redux boots cleanly until we add auth, profile, search, and suggestions slices
    _placeholder: (state: Record<string, unknown> = {}) => state,
});

export const setupStore = (preloadedState?: Partial<RootState>) =>
    configureStore({
        reducer: rootReducer,
        preloadedState,
    });

export const store = setupStore();
