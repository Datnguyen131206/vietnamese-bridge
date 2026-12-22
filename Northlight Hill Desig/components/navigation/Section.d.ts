import * as React from 'react';
/** Page band with a tone and a max-width container. Structural, so radius is 0. */
export interface SectionProps{
  tone?: 'default'|'alt'|'sky'|'dark'|'darkest';
  width?: 'prose'|'content'|'wide'|'full';
  /** Remove vertical padding (for bands that own their own spacing, e.g. hero). */
  flush?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Section(props: SectionProps): JSX.Element;
