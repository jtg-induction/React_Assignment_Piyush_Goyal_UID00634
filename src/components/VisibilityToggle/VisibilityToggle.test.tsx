import { describe, expect, it, vi } from 'vitest';

import { fireEvent, render, screen } from '@testing-library/react';

import { VisibilityToggle } from './VisibilityToggle.component';

describe('VisibilityToggle', () => {
    it('renders show label when hidden and calls onToggle on click', () => {
        const onToggle = vi.fn();
        render(<VisibilityToggle visible={false} onToggle={onToggle} />);

        const button = screen.getByRole('button', { name: /show value/i });
        fireEvent.click(button);

        expect(onToggle).toHaveBeenCalledTimes(1);
    });

    it('renders hide label when visible and respects disabled prop', () => {
        render(<VisibilityToggle visible={true} onToggle={vi.fn()} disabled />);

        expect(
            screen.getByRole('button', { name: /hide value/i }),
        ).toBeDisabled();
    });
});
