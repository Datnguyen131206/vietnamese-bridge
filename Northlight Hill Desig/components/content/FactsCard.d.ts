import * as React from 'react';
export interface Fact{ value: React.ReactNode; label: string; icon?: string }
/** Facts grouped into one card and divided by hairlines, not split into separate cards. */
export interface FactsCardProps{ items?: Fact[]; tone?: 'surface'|'dark'; float?: boolean; style?: React.CSSProperties }
export function FactsCard(props: FactsCardProps): JSX.Element;
