import type { GitHubUserSummary } from '@app-types';

export type SuggestionsBoxProps = {
    users: GitHubUserSummary[];
    loading: boolean;
    onDismiss: (index: number) => void;
};
