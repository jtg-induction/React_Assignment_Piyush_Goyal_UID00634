import { type UIEvent, useEffect, useState } from 'react';

import { useNavigate, useSearchParams } from 'react-router-dom';

import { Search } from '@mui/icons-material';
import {
    Autocomplete,
    Avatar,
    InputAdornment,
    Stack,
    Typography,
} from '@mui/material';

import type { GitHubUserSummary } from '@app-types';
import { ROUTES } from '@constants';
import { useDebounce } from '@hooks';
import { searchGitHubUsers } from '@services';
import { useAppSelector } from '@store';

import { SearchField } from './UserSearchBox.styles';

const PAGE_SIZE = 30;

/** Debounced GitHub user search box with paginated autocomplete results. */
export const UserSearchBox = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const urlUser = searchParams.get('user')?.trim() ?? '';
    const token = useAppSelector((state) => state.auth.token);

    const [inputValue, setInputValue] = useState(urlUser);
    const [options, setOptions] = useState<GitHubUserSummary[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const debouncedQuery = useDebounce(inputValue.trim(), 350);

    useEffect(() => {
        setInputValue(urlUser);
    }, [urlUser]);

    useEffect(() => {
        setPage(1);
    }, [debouncedQuery]);

    useEffect(() => {
        if (!debouncedQuery || debouncedQuery === urlUser) {
            setOptions([]);
            setHasMore(false);
            setError(null);
            return;
        }

        const controller = new AbortController();
        setLoading(true);
        setError(null);

        searchGitHubUsers(debouncedQuery, page, token, controller.signal)
            .then(({ items, total_count }) => {
                setOptions((prev) =>
                    page === 1 ? items : [...prev, ...items],
                );
                setHasMore(
                    items.length === PAGE_SIZE &&
                        page * PAGE_SIZE < total_count,
                );
                setLoading(false);
            })
            .catch((err: unknown) => {
                if (err instanceof DOMException && err.name === 'AbortError') {
                    return;
                }
                setError(
                    err instanceof Error
                        ? err.message
                        : 'Failed to search GitHub users.',
                );
                setLoading(false);
            });

        return () => controller.abort();
    }, [debouncedQuery, page, token, urlUser]);

    const handleSelectUser = (login: string) => {
        setInputValue(login);
        void navigate(`${ROUTES.ROOT}?user=${encodeURIComponent(login)}`);
    };

    const handleListboxScroll = (e: UIEvent<HTMLUListElement>) => {
        const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
        if (
            !loading &&
            hasMore &&
            scrollTop + clientHeight >= scrollHeight * 0.8
        ) {
            setPage((prev) => prev + 1);
        }
    };

    return (
        <Autocomplete
            freeSolo
            options={options}
            loading={loading}
            inputValue={inputValue}
            filterOptions={(x) => x}
            noOptionsText={error ?? 'No users found.'}
            getOptionLabel={(option) =>
                typeof option === 'string' ? option : option.login
            }
            onInputChange={(_, newValue) => setInputValue(newValue)}
            onChange={(_, value) => {
                const login =
                    typeof value === 'string' ? value.trim() : value?.login;
                if (login) {
                    handleSelectUser(login);
                }
            }}
            slotProps={{
                listbox: { onScroll: handleListboxScroll },
            }}
            renderOption={(props, option) => (
                <li {...props} key={option.id}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar src={option.avatar_url} alt={option.login} />
                        <Typography variant="body2">@{option.login}</Typography>
                    </Stack>
                </li>
            )}
            renderInput={(params) => (
                <SearchField
                    {...params}
                    size="small"
                    placeholder="Search GitHub users..."
                    slotProps={{
                        htmlInput: {
                            ...params.inputProps,
                            'aria-label': 'Search GitHub users',
                        },
                        input: {
                            ...params.InputProps,
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search fontSize="small" />
                                </InputAdornment>
                            ),
                        },
                    }}
                />
            )}
        />
    );
};
