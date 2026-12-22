import * as React from 'react';
export interface DisplayHeadlineProps{
  lead: React.ReactNode; accent?: string; trail?: string;
  as?: 'h1'|'h2'|'p'; size?: string; align?: 'start'|'center';
  tone?: 'ink'|'dark'; style?: React.CSSProperties;
}
/** Giant two-line headline with exactly one word narrowed on the width axis. */
export function DisplayHeadline(props: DisplayHeadlineProps): JSX.Element;
