import * as React from 'react';
/**
 * Month availability grid — four states, each with colour, glyph and label.
 * A day booked on one service line locks the other three.
 * @startingPoint section="Booking" subtitle="Availability calendar with four states" viewport="700x400"
 */
export interface AvailabilityCalendarProps{
  month?: string;
  /** 0 = month starts on Monday. */
  startDow?: number;
  days?: number;
  /** Day number → state. */
  statuses?: Record<number,'available'|'holding'|'booked'|'closed'>;
  selected?: number;
  onSelect?: (day: number)=>void;
  style?: React.CSSProperties;
}
export function AvailabilityCalendar(props: AvailabilityCalendarProps): JSX.Element;
