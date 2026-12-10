import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ThemeProvider } from '@mui/material';

import { fireEvent, render, screen } from '@testing-library/react';
import { theme } from '@theme';

import { LoginForm } from './LoginForm.component';
import type { LoginFormProps } from './LoginForm.type';

const defaultProps: LoginFormProps = {
    username: '',
    token: '',
    showToken: false,
    usernameError: undefined,
    tokenError: undefined,
    loading: false,
    authError: null,
    onUsernameChange: vi.fn(),
    onTokenChange: vi.fn(),
    onToggleShowToken: vi.fn(),
    onSubmit: vi.fn<LoginFormProps['onSubmit']>((e) => e.preventDefault()),
};

const renderLoginForm = (overrides: Partial<LoginFormProps> = {}) =>
    render(
        <ThemeProvider theme={theme}>
            <MemoryRouter>
                <LoginForm {...defaultProps} {...overrides} />
            </MemoryRouter>
        </ThemeProvider>,
    );

describe('LoginForm', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('calls change handlers when username and token inputs change', () => {
        const onUsernameChange = vi.fn();
        const onTokenChange = vi.fn();

        renderLoginForm({ onUsernameChange, onTokenChange });

        fireEvent.change(screen.getByLabelText(/github username/i), {
            target: { value: 'octocat' },
        });
        fireEvent.change(screen.getByLabelText(/personal access token/i), {
            target: { value: 'ghp_123' },
        });

        expect(onUsernameChange).toHaveBeenCalledWith('octocat');
        expect(onTokenChange).toHaveBeenCalledWith('ghp_123');
    });

    it('calls onToggleShowToken when visibility button is clicked', () => {
        const onToggleShowToken = vi.fn();
        renderLoginForm({ onToggleShowToken });

        fireEvent.click(screen.getByRole('button', { name: /show token/i }));

        expect(onToggleShowToken).toHaveBeenCalledTimes(1);
    });

    it('calls onSubmit when form is submitted', () => {
        const onSubmit = vi.fn<LoginFormProps['onSubmit']>((e) =>
            e.preventDefault(),
        );
        renderLoginForm({ onSubmit });

        fireEvent.click(screen.getByRole('button', { name: /login/i }));

        expect(onSubmit).toHaveBeenCalledTimes(1);
    });
});
