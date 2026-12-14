import type { GitHubUserSummary } from '@app-types';

export type UserSearchBoxProps = {
    open: boolean;
    inputValue: string;
    options: GitHubUserSummary[];
    loading: boolean;
    error: string | null;
    onInputChange: (value: string) => void;
    onSelectUser: (login: string) => void;
    onLoadMore: () => void;
};
