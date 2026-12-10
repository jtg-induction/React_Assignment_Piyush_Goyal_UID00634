import { describe, expect, it } from 'vitest';

import { validateLogin } from './Login.util';

describe('validateLogin', () => {
    it('returns errors for empty or whitespace inputs', () => {
        const errors = validateLogin('   ', '   ');

        expect(errors.username).toBeTruthy();
        expect(errors.token).toBeTruthy();
    });

    it('returns no errors when username and token are valid', () => {
        expect(validateLogin('octocat', 'ghp_valid_token')).toEqual({});
    });
});
