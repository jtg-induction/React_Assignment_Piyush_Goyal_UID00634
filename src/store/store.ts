import { combineReducers, configureStore } from '@reduxjs/toolkit';

import authReducer from './slices/auth.slice';
import useReducer from './slices/user.slice';
import type { RootState } from './store.type';

export const rootReducer = combineReducers({
    auth: authReducer,
    user: useReducer,
});

export const setupStore = (preloadedState?: Partial<RootState>) =>
    configureStore({
        reducer: rootReducer,
        preloadedState,
    });

export const store = setupStore();
