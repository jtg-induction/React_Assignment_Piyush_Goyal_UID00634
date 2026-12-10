import type { FormEvent } from 'react';

export type LoginFormProps = {
    username: string;
    token: string;
    showToken: boolean;
    usernameError?: string;
    tokenError?: string;
    onUsernameChange: (value: string) => void;
    onTokenChange: (value: string) => void;
    onToggleShowToken: () => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
    loading: boolean;
    authError: string | null;
};
