import { combineReducers, configureStore } from '@reduxjs/toolkit';

import { authListenerMiddleware, authReducer } from './slices/auth.slice';
import type { RootState } from './store.type';

export const rootReducer = combineReducers({
    auth: authReducer,
});

export const setupStore = (preloadedState?: Partial<RootState>) =>
    configureStore({
        reducer: rootReducer,
        preloadedState,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().prepend(authListenerMiddleware.middleware),
    });

export const store = setupStore();
