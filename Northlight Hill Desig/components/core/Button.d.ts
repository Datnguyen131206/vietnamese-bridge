import * as React from 'react';

/**
 * Primary action control. Pill body with a trailing circular badge that signals
 * where the action leads; the badge nudges 3px right on hover.
 * @startingPoint section="Core" subtitle="Pill buttons with trailing badge disc" viewport="700x200"
 */
export interface ButtonProps {
  /** Visual treatment. `inverse`/`onDark` are for dark bands and hero overlays. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'inverse' | 'onDark' | 'danger';
  /** 44 / 56 / 68px tall. Never set an explicit width — FR strings run 15-20% longer. */
  size?: 'sm' | 'md' | 'lg';
  /** Glyph or icon node inside the trailing badge. */
  icon?: React.ReactNode;
  /** Hide the badge for dense/secondary placements. */
  showBadge?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  href?: string;
  as?: 'button' | 'a';
  onClick?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Button(props: ButtonProps): JSX.Element;
