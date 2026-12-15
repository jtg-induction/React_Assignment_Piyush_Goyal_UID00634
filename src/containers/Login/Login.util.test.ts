import { describe, expect, it } from 'vitest';

import { validateLogin } from './Login.util';

describe('validateLogin', () => {
    it('returns errors for empty or whitespace inputs', () => {
        const errors = validateLogin({ username: '   ', token: '   ' });

        expect(errors.username).toBeTruthy();
        expect(errors.token).toBeTruthy();
    });

    it('returns no errors when username and token are valid', () => {
        expect(
            validateLogin({
                username: 'octocat',
                token: 'ghp_valid_token_123456',
            }),
        ).toEqual({});
    });
});
