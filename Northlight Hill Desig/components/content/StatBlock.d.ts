import * as React from 'react';
/** Headline figure with a small uppercase label. */
export interface StatBlockProps{ value: React.ReactNode; label: string; note?: string; onDark?: boolean; align?: 'left'|'center'; style?: React.CSSProperties }
export function StatBlock(props: StatBlockProps): JSX.Element;
