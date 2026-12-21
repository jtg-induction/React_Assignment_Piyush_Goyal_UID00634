import type { UIEvent } from 'react';

import { Search } from '@mui/icons-material';
import {
    Autocomplete,
    Avatar,
    InputAdornment,
    Stack,
    Typography,
} from '@mui/material';

import { SEARCH_CONFIG } from '@constants';

import { SearchField } from './UserSearchBox.style';
import type { UserSearchBoxProps } from './UserSearchBox.type';

export const UserSearchBox = (props: UserSearchBoxProps) => {
    const {
        open,
        inputValue,
        options,
        loading,
        onInputChange,
        onSelectUser,
        onLoadMore,
    } = props;
    const handleListboxScroll = (e: UIEvent<HTMLUListElement>) => {
        const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
        if (
            scrollTop + clientHeight >=
            scrollHeight * SEARCH_CONFIG.SCROLL_THRESHOLD
        ) {
            onLoadMore();
        }
    };

    return (
        <Autocomplete
            freeSolo
            open={open}
            options={options}
            loading={loading}
            inputValue={inputValue}
            filterOptions={(x) => x}
            noOptionsText="No users found."
            getOptionLabel={(option) =>
                typeof option === 'string' ? option : option.login
            }
            onInputChange={(_, newValue) => onInputChange(newValue)}
            onChange={(_, value) => {
                const login =
                    typeof value === 'string' ? value.trim() : value?.login;
                if (login) {
                    onSelectUser(login);
                }
            }}
            slotProps={{
                listbox: { onScroll: handleListboxScroll },
            }}
            renderOption={(optionProps, option) => (
                <li {...optionProps} key={option.id}>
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
