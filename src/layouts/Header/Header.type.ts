import type { ElementType } from 'react';
import type { NavLinkProps } from 'react-router-dom';

export type NavButtonLinkProps = {
    component?: ElementType;
} & Partial<Pick<NavLinkProps, 'to'>>;
