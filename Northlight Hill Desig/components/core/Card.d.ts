import * as React from 'react';
/**
 * Container at the 20px CONTAINER radius tier.
 * @startingPoint section="Core" subtitle="Cards, badges, eyebrows, links" viewport="700x300"
 */
export interface CardProps{
  tone?: 'surface'|'alt'|'sky'|'dark';
  /** Corner disc glyph — signals "this card is a tool", e.g. calculator widgets. */
  badge?: React.ReactNode;
  /** Lift + deepen shadow on hover. Only for cards that are actually clickable. */
  interactive?: boolean;
  padding?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Card(props: CardProps): JSX.Element;
