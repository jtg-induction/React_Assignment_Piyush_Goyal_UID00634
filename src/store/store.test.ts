import { describe, expect, it } from 'vitest';

import { rootReducer, setupStore } from '@store';

describe('Redux store', () => {
    it('initializes cleanly with default state', () => {
        const testStore = setupStore();
        const initialState = rootReducer(undefined, { type: '@@INIT' });

        expect(testStore.getState()).toEqual(initialState);
    });

    it('accepts preloadedState', () => {
        const initialState = rootReducer(undefined, { type: '@@INIT' });
        const preloadedState = structuredClone(initialState);
        const testStore = setupStore(preloadedState);

        expect(testStore.getState()).toEqual(preloadedState);
        expect(testStore.getState()).not.toBe(initialState);
    });
});
