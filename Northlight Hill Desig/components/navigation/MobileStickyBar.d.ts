import * as React from 'react';
export interface StickyAction{ label: string; primary?: boolean }
/** Bottom-pinned conversion bar for mobile. Not an afterthought — highest-converting surface. */
export interface MobileStickyBarProps{ actions?: StickyAction[]; onAction?: (label: string)=>void; style?: React.CSSProperties }
export function MobileStickyBar(props: MobileStickyBarProps): JSX.Element;
