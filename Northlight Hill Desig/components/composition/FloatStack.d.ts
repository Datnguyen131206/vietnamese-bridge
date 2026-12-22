import * as React from 'react';
export type FloatCorner = 'bottom-right'|'bottom-left'|'top-right'|'inset-right'|'inset-left';
export interface FloatStackProps{
  media: React.ReactNode; card?: React.ReactNode; corner?: FloatCorner;
  width?: string; stackAt?: number; gap?: string; style?: React.CSSProperties;
}
/** One card breaking into the edge of one media block. One float per composition. */
export function FloatStack(props: FloatStackProps): JSX.Element;
