import * as React from 'react';
/** Disc-and-label control for "watch"/"view" actions rather than navigation. */
export interface MediaButtonProps{ icon?: React.ReactNode; onDark?: boolean; onClick?: ()=>void; children?: React.ReactNode; style?: React.CSSProperties }
export function MediaButton(props: MediaButtonProps): JSX.Element;
