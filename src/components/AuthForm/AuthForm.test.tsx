import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ThemeProvider } from '@mui/material';

import { fireEvent, render, screen } from '@testing-library/react';
import { theme } from '@theme';

import { AuthForm } from './AuthForm.component';
import type { AuthFormProps } from './AuthForm.type';

const defaultProps: AuthFormProps = {
    fields: [
        {
            id: 'username',
            label: 'Username',
            value: '',
            onChange: vi.fn(),
        },
        {
            id: 'password',
            label: 'Password',
            type: 'password',
            value: '',
            onChange: vi.fn(),
        },
    ],
    loading: false,
    onSubmit: vi.fn<AuthFormProps['onSubmit']>((e) => e.preventDefault()),
};

const renderAuthForm = (overrides: Partial<AuthFormProps> = {}) =>
    render(
        <ThemeProvider theme={theme}>
            <AuthForm {...defaultProps} {...overrides} />
        </ThemeProvider>,
    );

describe('AuthForm', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('calls field onChange handlers when inputs change', () => {
        const onUsernameChange = vi.fn();
        const onPasswordChange = vi.fn();

        renderAuthForm({
            fields: [
                {
                    id: 'username',
                    label: 'Username',
                    value: '',
                    onChange: onUsernameChange,
                },
                {
                    id: 'password',
                    label: 'Password',
                    type: 'password',
                    value: '',
                    onChange: onPasswordChange,
                },
            ],
        });

        fireEvent.change(screen.getByLabelText(/username/i), {
            target: { value: 'octocat' },
        });
        fireEvent.change(screen.getByLabelText(/password/i), {
            target: { value: 'secret' },
        });

        expect(onUsernameChange).toHaveBeenCalledWith('octocat');
        expect(onPasswordChange).toHaveBeenCalledWith('secret');
    });

    it('renders field validation errors and disables controls when loading', () => {
        renderAuthForm({
            loading: true,
            loadingLabel: 'Submitting...',
            fields: [
                {
                    id: 'username',
                    label: 'Username',
                    value: '',
                    error: 'Username is required',
                    onChange: vi.fn(),
                },
            ],
        });

        expect(screen.getByText('Username is required')).toBeInTheDocument();
        expect(screen.getByLabelText(/username/i)).toBeDisabled();
        expect(
            screen.getByRole('button', { name: /submitting/i }),
        ).toBeDisabled();
    });

    it('calls onSubmit when form is submitted', () => {
        const onSubmit = vi.fn<AuthFormProps['onSubmit']>((e) =>
            e.preventDefault(),
        );
        renderAuthForm({ submitLabel: 'Sign in', onSubmit });

        fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

        expect(onSubmit).toHaveBeenCalledTimes(1);
    });
});
