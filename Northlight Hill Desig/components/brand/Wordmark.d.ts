import * as React from 'react';
/**
 * Typographic wordmark — placeholder for the not-yet-drawn brand mark.
 * @startingPoint section="Brand" subtitle="Type-only wordmark lockup" viewport="700x160"
 */
export interface WordmarkProps{
  onDark?: boolean;
  size?: number;
  /** Second line under a hairline, e.g. "VENUE · STURGEON COUNTY AB". */
  sub?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Wordmark(props: WordmarkProps): JSX.Element;
