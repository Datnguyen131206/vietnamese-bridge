import * as React from 'react';
/** Direction of the swept edge. `hero` is the full-height split-hero sweep. */
export type Arc = 'left'|'right'|'top'|'soft'|'leaf'|'hero';
export interface ArcMediaProps{
  src?: string; alt?: string; arc?: Arc; ratio?: string; overlay?: string;
  caption?: React.ReactNode; label?: string; children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** Photograph behind one swept edge — the only sanctioned use of the arc tier. */
export function ArcMedia(props: ArcMediaProps): JSX.Element;
