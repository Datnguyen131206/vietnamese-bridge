import * as React from 'react';
/**
 * Full-bleed hero with the mandatory overlay system.
 * @startingPoint section="Page sections" subtitle="Hero with overlay + trust bar" viewport="1280x720"
 */
export interface HeroProps{
  src?: string; alt?: string;
  /** `bottom` default · `side` for left-aligned copy · `full` for busy frames · `plate` for snow/white sky. */
  overlay?: 'bottom'|'side'|'full'|'plate';
  align?: 'left'|'center';
  minHeight?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Hero(props: HeroProps): JSX.Element;
