import * as React from 'react';
export interface Crumb{ label: string; href?: string }
/** Breadcrumb trail; ship BreadcrumbList schema alongside it. */
export interface BreadcrumbProps{ items?: Crumb[]; onDark?: boolean; style?: React.CSSProperties }
export function Breadcrumb(props: BreadcrumbProps): JSX.Element;
