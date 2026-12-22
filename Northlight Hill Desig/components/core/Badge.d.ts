import * as React from 'react';
/** Status / category pill. Text is mandatory: colour never carries meaning alone. */
export interface BadgeProps{
  tone?: 'neutral'|'sky'|'available'|'holding'|'booked'|'closed'|'error'|'success'|'peak'|'onDark';
  /** Service-line dot: a Weddings, b Glamping, c Photoshoots, d Corporate. */
  line?: 'a'|'b'|'c'|'d';
  dot?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Badge(props: BadgeProps): JSX.Element;
