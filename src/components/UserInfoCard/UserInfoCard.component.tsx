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

import type { ConnectionType } from '@services';

import {
    BannerHeader,
    FollowButton,
    ProfileAvatar,
    ProfileCard,
    StatIconBox,
    StatTile,
} from './UserInfoCard.style';
import type { UserInfoCardProps } from './UserInfoCard.type';

const formatUrl = (url: string) =>
    /^https?:\/\//i.test(url) ? url : `https://${url}`;

export const UserInfoCard = (props: UserInfoCardProps) => {
    const {
        user,
        showFollowButton = false,
        followLoading = false,
        onFollow,
        onStatClick,
    } = props;

    const stats: {
        label: string;
        type: ConnectionType;
        value: number;
        Icon: typeof People;
    }[] = [
        {
            label: 'Followers',
            type: 'followers',
            value: user.followers,
            Icon: People,
        },
        {
            label: 'Following',
            type: 'following',
            value: user.following,
            Icon: PersonOutline,
        },
    ];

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
                        <Typography variant="h3" mt={0.5}>
                            @{user.login}
                        </Typography>
                    </Box>
                </Stack>

                {showFollowButton && (
                    <FollowButton
                        variant="contained"
                        startIcon={<PersonAddAlt1 />}
                        disabled={followLoading}
                        onClick={onFollow}
                    >
                        {followLoading ? 'Following...' : 'Follow'}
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
                            disabled={!onStatClick}
                            onClick={() => onStatClick?.(type)}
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
                            <Link
                                href={user.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="body2"
                                underline="hover"
                                display="inline-flex"
                                alignItems="center"
                                gap={0.5}
                            >
                                {user.html_url.replace(/^https?:\/\//, '')}
                                <OpenInNew fontSize="inherit" />
                            </Link>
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
                                <Link
                                    href={formatUrl(user.blog)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="body2"
                                    underline="hover"
                                    display="inline-flex"
                                    alignItems="center"
                                    gap={0.5}
                                >
                                    {user.blog}
                                    <OpenInNew fontSize="inherit" />
                                </Link>
                            </Stack>
                        )}
                    </Stack>
                </Stack>
            </Stack>
        </ProfileCard>
    );
};
