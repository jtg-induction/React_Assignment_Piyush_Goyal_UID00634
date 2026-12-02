import { describe, expect, it } from 'vitest';

import { setupStore } from '@store';

describe('Redux store', () => {
    it('initializes cleanly with default state', () => {
        const testStore = setupStore();
        expect(testStore.getState()).toEqual({
            _placeholder: {},
        });
    });

    it('accepts preloadedState', () => {
        const testStore = setupStore({
            _placeholder: { initialized: true },
        });
        expect(testStore.getState()._placeholder).toEqual({
            initialized: true,
        });
    });
});
