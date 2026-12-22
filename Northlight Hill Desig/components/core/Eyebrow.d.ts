import * as React from 'react';
/** Uppercase kicker with 0.24em tracking and an optional leading glyph. */
export interface EyebrowProps{ glyph?: React.ReactNode; onDark?: boolean; children?: React.ReactNode; style?: React.CSSProperties }
export function Eyebrow(props: EyebrowProps): JSX.Element;
