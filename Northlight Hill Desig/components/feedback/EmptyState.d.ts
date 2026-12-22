import * as React from 'react';
/** Zero-result state for filtered galleries and fully-booked months. */
export interface EmptyStateProps{ title: string; text?: string; action?: string; onAction?: ()=>void; style?: React.CSSProperties }
export function EmptyState(props: EmptyStateProps): JSX.Element;
