import type { GitHubUser } from '@app-types';

export type ProfilePageProps = {
    user?: GitHubUser;
    showFollowButton?: boolean;
    onFollow?: () => void;
};
