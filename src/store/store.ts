import { combineReducers, configureStore } from '@reduxjs/toolkit';

import authReducer from './slices/auth.slice';
import type { RootState } from './store.type';

export const rootReducer = combineReducers({
    auth: authReducer,
});

export const setupStore = (preloadedState?: Partial<RootState>) =>
    configureStore({
        reducer: rootReducer,
        preloadedState,
    });

export const store = setupStore();
