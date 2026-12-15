import type { GitHubUser } from '@app-types';
import type { ConnectionType } from '@services';

export type UserInfoCardProps = {
    user: GitHubUser;
    showFollowButton?: boolean;
    followLoading?: boolean;
    onFollow?: () => void;
    onStatClick?: (type: ConnectionType) => void;
};
