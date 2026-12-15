import type { GitHubUserSummary } from '@app-types';
import type { ConnectionType } from '@services';

export type UserConnectionsDialogProps = {
    open: boolean;
    onClose: () => void;
    type: ConnectionType;
    totalCount: number;
    users: GitHubUserSummary[];
    loading: boolean;
    hasMore: boolean;
    onLoadMore: () => void;
    onUserSelect: (username: string) => void;
};
