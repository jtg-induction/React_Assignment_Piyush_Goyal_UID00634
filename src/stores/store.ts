import { combineReducers, configureStore } from '@reduxjs/toolkit';

const rootReducer = combineReducers({
    // Temporary placeholder so Redux boots cleanly until we add auth, profile, search, and suggestions slices
    _placeholder: (state: Record<string, unknown> = {}) => state,
});

export const setupStore = (
    preloadedState?: Partial<ReturnType<typeof rootReducer>>,
) =>
    configureStore({
        reducer: rootReducer,
        preloadedState,
    });

export const store = setupStore();
