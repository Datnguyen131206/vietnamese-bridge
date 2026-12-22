import * as React from 'react';
export interface TrustItem{ label: string; icon?: string }
/** Four-fact bar. `overlap` pulls it 3rem up over the hero edge. */
export interface TrustBarProps{ items?: TrustItem[]; tone?: 'sky'|'dark'; overlap?: boolean; style?: React.CSSProperties }
export function TrustBar(props: TrustBarProps): JSX.Element;
