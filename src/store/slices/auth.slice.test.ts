import { describe, expect, it } from 'vitest';

import authReducer from './auth.slice';

describe('authSlice', () => {
    it('returns the initial state', () => {
        expect(authReducer(undefined, { type: '@@INIT' })).toEqual({
            user: null,
            token: null,
            loading: false,
            error: null,
        });
    });
});
