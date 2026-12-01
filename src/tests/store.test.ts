import { describe, expect, it } from 'vitest';

import { setupStore } from '@stores';

describe('Redux store', () => {
    it('initializes cleanly with default state', () => {
        const testStore = setupStore();
        expect(testStore.getState()).toEqual({
            auth: {
                user: null,
                token: null,
                loading: false,
                error: null,
            },
        });
    });

    it('accepts preloadedState', () => {
        const testStore = setupStore({
            auth: {
                user: null,
                token: 'ghp_testtoken123',
                loading: false,
                error: null,
            },
        });
        expect(testStore.getState().auth.token).toBe('ghp_testtoken123');
    });
});
