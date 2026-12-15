import { combineReducers, configureStore } from '@reduxjs/toolkit';

import { authListenerMiddleware, authReducer } from './slices/auth.slice';
import { uiReducer } from './slices/ui.slice';
import { userReducer } from './slices/user.slice';
import type { RootState } from './store.type';

export const rootReducer = combineReducers({
    auth: authReducer,
    ui: uiReducer,
    user: userReducer,
});

export const setupStore = (preloadedState?: Partial<RootState>) =>
    configureStore({
        reducer: rootReducer,
        preloadedState,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().prepend(authListenerMiddleware.middleware),
    });

export const store = setupStore();
