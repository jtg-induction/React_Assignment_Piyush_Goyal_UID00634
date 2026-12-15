import type { GitHubUser } from '@app-types';

export type ProfileContainerProps = {
    user?: GitHubUser;
    showFollowButton?: boolean;
    followLoading?: boolean;
    onFollow?: () => void;
};
