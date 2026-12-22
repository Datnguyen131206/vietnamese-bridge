import * as React from 'react';
/**
 * Split hero — copy on the light field, photograph swept in behind an organic arc.
 * @startingPoint section="Page sections" subtitle="Split hero with arc-masked photograph" viewport="1440x900"
 */
export interface HeroSplitProps{
  src?: string; alt?: string;
  minHeight?: string;
  /** Optional scrim over the photograph — only needed if something sits on it. */
  overlay?: string|null;
  /** The site header, rendered on top of the photograph. */
  header?: React.ReactNode;
  /** Node pinned to the bottom-right of the photograph (e.g. the booking widget). */
  aside?: React.ReactNode;
  /** Full-width bar pinned to the bottom-left, overlapping the curve (the trust bar). */
  footerBar?: React.ReactNode;
  /** Circular up/down rail buttons at the right edge. */
  arrows?: boolean;
  /**
   * Viewport width at or below which the split becomes a photo band above the copy.
   * Default 1100 — narrower than that, the copy column would cross the sweep's waist
   * and land on the photograph. Do not raise it without re-checking the curve.
   */
  stackAt?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function HeroSplit(props: HeroSplitProps): JSX.Element;
