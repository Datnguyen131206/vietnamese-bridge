import * as React from 'react';
/**
 * Site header.
 * @startingPoint section="Navigation" subtitle="Header, footer, breadcrumb, sticky bar" viewport="1280x260"
 */
export interface HeaderProps{
  items?: string[];
  /** Submenu shown under the `Events` nav item. Default Weddings/Camping/Community. */
  events?: string[];
  active?: string;
  /** Transparent treatment for placement over a hero image. */
  onDark?: boolean;
  /**
   * Overlay layout: no background or border, nav centred at the larger body size,
   * CTA pill plus the circular burger always visible. For sitting on top of a hero.
   */
  overlay?: boolean;
  /** Second wordmark line, e.g. "VENUE · STURGEON COUNTY AB". */
  sub?: string;
  /** Mobile layout: wordmark + 52px burger, no nav. */
  compact?: boolean;
  onNavigate?: (item: string)=>void;
  onBurger?: ()=>void;
  /** Viewport width at or below which the header collapses on its own. Default 1080. */
  collapseAt?: number;
  style?: React.CSSProperties;
}
export function Header(props: HeaderProps): JSX.Element;
