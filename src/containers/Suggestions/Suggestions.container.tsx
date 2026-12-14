import { useEffect, useState } from 'react';

import { Refresh } from '@mui/icons-material';
import { Button, Container, Stack, Typography } from '@mui/material';

import type { GitHubUserSummary } from '@app-types';
import { SuggestionsBox } from '@components';
import { fetchSuggestedUsers } from '@services';
import { showSnackbar, useAppDispatch, useAppSelector } from '@store';

const VISIBLE_COUNT = 3;

export const Suggestions = () => {
    const dispatch = useAppDispatch();
    const token = useAppSelector((state) => state.auth.token);
    const [pool, setPool] = useState<GitHubUserSummary[]>([]);
    const [visible, setVisible] = useState<GitHubUserSummary[]>([]);
    const [loading, setLoading] = useState(true);

    const loadSuggestions = async (signal?: AbortSignal) => {
        setLoading(true);
        try {
            const data = await fetchSuggestedUsers(
                Math.floor(Math.random() * 1000),
                token,
                signal,
            );
            setVisible(data.slice(0, VISIBLE_COUNT));
            setPool(data.slice(VISIBLE_COUNT));
            setLoading(false);
        } catch (err: unknown) {
            if (err instanceof DOMException && err.name === 'AbortError') {
                return;
            }
            dispatch(
                showSnackbar({
                    message:
                        err instanceof Error
                            ? err.message
                            : 'Failed to load suggestions.',
                    severity: 'error',
                }),
            );
            setLoading(false);
        }
    };

    useEffect(() => {
        const controller = new AbortController();
        void loadSuggestions(controller.signal);
        return () => controller.abort();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token]);

    const handleRefresh = () => {
        if (pool.length >= VISIBLE_COUNT) {
            setVisible(pool.slice(0, VISIBLE_COUNT));
            setPool(pool.slice(VISIBLE_COUNT));
        } else {
            void loadSuggestions();
        }
    };

    const handleDismiss = (index: number) => {
        if (pool.length > 0) {
            const updated = [...visible];
            updated[index] = pool[0];
            setVisible(updated);
            setPool(pool.slice(1));
        } else {
            void loadSuggestions();
        }
    };

    return (
        <Container maxWidth="md">
            <Stack spacing={4} py={4}>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    spacing={2}
                >
                    <Stack spacing={0.5}>
                        <Typography variant="h2" component="h1">
                            Who to follow
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Discover interesting GitHub accounts.
                        </Typography>
                    </Stack>

                    <Button
                        variant="outlined"
                        startIcon={<Refresh />}
                        onClick={handleRefresh}
                        disabled={loading}
                    >
                        Refresh
                    </Button>
                </Stack>

                <SuggestionsBox
                    users={visible}
                    loading={loading}
                    onDismiss={handleDismiss}
                />
            </Stack>
        </Container>
    );
};
