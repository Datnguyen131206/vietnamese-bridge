import * as React from 'react';
/**
 * Compact date-picker card that floats over the hero photograph.
 * @startingPoint section="Booking" subtitle="Floating hero booking widget" viewport="700x300"
 */
export interface BookingWidgetProps{
  month?: string; days?: number; startDow?: number;
  selected?: number; unavailable?: number[];
  title?: string; text?: string; action?: string;
  onSelect?: (day: number)=>void; onAction?: ()=>void;
  style?: React.CSSProperties;
}
export function BookingWidget(props: BookingWidgetProps): JSX.Element;
