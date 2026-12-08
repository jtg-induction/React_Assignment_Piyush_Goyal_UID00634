import type { KeyboardEvent } from 'react';

import {
    Email,
    Language,
    Link as LinkIcon,
    LocationOn,
    OpenInNew,
    People,
    PersonAddAlt1,
    PersonOutline,
} from '@mui/icons-material';
import { Box, Divider, Link, Stack, Typography } from '@mui/material';

import type { GitHubUser } from '@app-types';
import type { ConnectionType } from '@services';

import {
    BannerHeader,
    ExternalLink,
    FollowButton,
    HandleText,
    ProfileAvatar,
    ProfileCard,
    StatIconBox,
    StatTile,
} from './UserInfoCard.styles';

interface UserInfoCardProps {
    user: GitHubUser;
    showFollowButton?: boolean;
    onFollow?: () => void;
    onStatClick?: (type: ConnectionType) => void;
}

const formatUrl = (url: string) =>
    /^https?:\/\//i.test(url) ? url : `https://${url}`;

/**
 * Displays a GitHub user's profile banner, follower/following counts, bio,
 * and contact links.
 */
export const UserInfoCard = ({
    user,
    showFollowButton = false,
    onFollow,
    onStatClick,
}: UserInfoCardProps) => {
    const stats = [
        {
            label: 'Followers',
            type: 'followers' as const,
            value: user.followers,
            Icon: People,
        },
        {
            label: 'Following',
            type: 'following' as const,
            value: user.following,
            Icon: PersonOutline,
        },
    ];

    const handleStatKeyDown = (
        e: KeyboardEvent<HTMLDivElement>,
        type: ConnectionType,
    ) => {
        if (onStatClick && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onStatClick(type);
        }
    };

    return (
        <ProfileCard>
            <BannerHeader>
                <Stack direction="row" spacing={4} alignItems="center">
                    <ProfileAvatar
                        src={user.avatar_url}
                        alt={user.login}
                        variant="rounded"
                    />
                    <Box>
                        <Typography variant="h2">
                            {user.name ?? user.login}
                        </Typography>
                        <HandleText variant="h3">@{user.login}</HandleText>
                    </Box>
                </Stack>

                {showFollowButton && (
                    <FollowButton
                        variant="contained"
                        startIcon={<PersonAddAlt1 />}
                        onClick={onFollow}
                    >
                        Follow
                    </FollowButton>
                )}
            </BannerHeader>

            <Stack
                direction={{ xs: 'column', md: 'row' }}
                divider={<Divider orientation="vertical" flexItem />}
                spacing={5}
                p={{ xs: 4, sm: 6 }}
            >
                <Stack
                    direction="row"
                    spacing={3}
                    alignItems="center"
                    flexShrink={0}
                >
                    {stats.map(({ label, type, value, Icon }) => (
                        <StatTile
                            key={label}
                            direction="row"
                            spacing={2}
                            alignItems="center"
                            clickable={Boolean(onStatClick)}
                            role={onStatClick ? 'button' : undefined}
                            tabIndex={onStatClick ? 0 : undefined}
                            onClick={
                                onStatClick
                                    ? () => onStatClick(type)
                                    : undefined
                            }
                            onKeyDown={
                                onStatClick
                                    ? (e) => handleStatKeyDown(e, type)
                                    : undefined
                            }
                        >
                            <StatIconBox>
                                <Icon />
                            </StatIconBox>
                            <Box>
                                <Typography variant="h3">
                                    {value.toLocaleString()}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {label}
                                </Typography>
                            </Box>
                        </StatTile>
                    ))}
                </Stack>

                <Stack spacing={1.5} flex={1}>
                    <Typography variant="h4">About</Typography>
                    <Typography variant="body1" color="text.secondary">
                        {user.bio ?? 'No bio provided.'}
                    </Typography>

                    <Stack spacing={1.5} pt={1}>
                        {user.location && (
                            <Stack
                                direction="row"
                                spacing={1.5}
                                alignItems="center"
                            >
                                <LocationOn fontSize="small" color="action" />
                                <Typography variant="body2">
                                    {user.location}
                                </Typography>
                            </Stack>
                        )}

                        <Stack
                            direction="row"
                            spacing={1.5}
                            alignItems="center"
                        >
                            <LinkIcon fontSize="small" color="action" />
                            <ExternalLink
                                href={user.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="body2"
                                underline="hover"
                            >
                                {user.html_url.replace(/^https?:\/\//, '')}
                                <OpenInNew fontSize="inherit" />
                            </ExternalLink>
                        </Stack>

                        {user.email && (
                            <Stack
                                direction="row"
                                spacing={1.5}
                                alignItems="center"
                            >
                                <Email fontSize="small" color="action" />
                                <Link
                                    href={`mailto:${user.email}`}
                                    variant="body2"
                                    underline="hover"
                                >
                                    {user.email}
                                </Link>
                            </Stack>
                        )}

                        {user.blog && (
                            <Stack
                                direction="row"
                                spacing={1.5}
                                alignItems="center"
                            >
                                <Language fontSize="small" color="action" />
                                <Typography variant="body2" fontWeight={600}>
                                    Blog
                                </Typography>
                                <ExternalLink
                                    href={formatUrl(user.blog)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="body2"
                                    underline="hover"
                                >
                                    {user.blog}
                                    <OpenInNew fontSize="inherit" />
                                </ExternalLink>
                            </Stack>
                        )}
                    </Stack>
                </Stack>
            </Stack>
        </ProfileCard>
    );
};
