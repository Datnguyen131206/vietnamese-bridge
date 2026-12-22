import * as React from 'react';
/**
 * Weather comparison slider — same view, sun versus rain.
 * @startingPoint section="Media" subtitle="Weather comparison slider" viewport="700x400"
 */
export interface ComparisonSliderProps{
  beforeSrc?: string; afterSrc?: string;
  beforeLabel?: string; afterLabel?: string;
  ratio?: string; style?: React.CSSProperties;
}
export function ComparisonSlider(props: ComparisonSliderProps): JSX.Element;
