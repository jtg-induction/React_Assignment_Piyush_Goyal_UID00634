import { combineReducers, configureStore } from '@reduxjs/toolkit';

import authReducer from './slices/auth.slice';

const rootReducer = combineReducers({
    auth: authReducer,
});

export const setupStore = (
    preloadedState?: Partial<ReturnType<typeof rootReducer>>,
) =>
    configureStore({
        reducer: rootReducer,
        preloadedState,
    });

export const store = setupStore();
