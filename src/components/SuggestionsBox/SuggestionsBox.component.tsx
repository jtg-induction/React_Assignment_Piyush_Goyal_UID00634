import { Close } from '@mui/icons-material';
import {
    Box,
    Card,
    CircularProgress,
    IconButton,
    Stack,
    Typography,
} from '@mui/material';

import { ROUTES } from '@constants';

import {
    LoaderBox,
    ProfileLink,
    SuggestionAvatar,
} from './SuggestionsBox.style';
import type { SuggestionsBoxProps } from './SuggestionsBox.type';

export const SuggestionsBox = (props: SuggestionsBoxProps) => {
    const { users, loading, onDismiss } = props;

    if (loading) {
        return (
            <LoaderBox>
                <CircularProgress size={28} />
            </LoaderBox>
        );
    }

    return (
        <Stack spacing={2}>
            {users.map((user, index) => (
                <Card key={user.id} variant="outlined">
                    <Box px={3} py={2}>
                        <Stack
                            direction="row"
                            alignItems="center"
                            justifyContent="space-between"
                            spacing={2}
                        >
                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={2}
                            >
                                <SuggestionAvatar
                                    src={user.avatar_url}
                                    alt={user.login}
                                />
                                <Stack spacing={0.5}>
                                    <ProfileLink
                                        to={`${ROUTES.ROOT}?user=${encodeURIComponent(user.login)}`}
                                    >
                                        @{user.login}
                                    </ProfileLink>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        View GitHub profile
                                    </Typography>
                                </Stack>
                            </Stack>

                            <IconButton
                                aria-label={`Dismiss ${user.login}`}
                                onClick={() => onDismiss(index)}
                            >
                                <Close fontSize="small" />
                            </IconButton>
                        </Stack>
                    </Box>
                </Card>
            ))}
        </Stack>
    );
};
