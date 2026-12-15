import type { FormEvent, ReactNode } from 'react';

import type { TextFieldProps } from '@mui/material';

export type AuthFormFieldConfig = Pick<
    TextFieldProps,
    'label' | 'type' | 'placeholder' | 'autoComplete'
> & {
    id: string;
    value: string;
    error?: string;
    onChange: (value: string) => void;
    endAdornment?: ReactNode;
};

export type AuthFormProps = {
    fields: AuthFormFieldConfig[];
    submitLabel?: string;
    loadingLabel?: string;
    loading?: boolean;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};
