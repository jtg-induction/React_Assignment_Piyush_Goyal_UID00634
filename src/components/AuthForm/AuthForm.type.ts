import type { FormEvent, HTMLInputTypeAttribute, ReactNode } from 'react';

export type AuthFormFieldConfig = {
    id: string;
    label: string;
    type?: HTMLInputTypeAttribute;
    placeholder?: string;
    autoComplete?: string;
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
    error?: string | null;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};
