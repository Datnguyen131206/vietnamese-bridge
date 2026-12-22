import * as React from 'react';
/**
 * Review card. Event type, month and source are required — an unattributed quote reads invented.
 * @startingPoint section="Cards" subtitle="Testimonial, vendor and real-wedding cards" viewport="1120x420"
 */
export interface TestimonialCardProps{ quote: React.ReactNode; name: string; event: string; date: string; source?: string; style?: React.CSSProperties }
export function TestimonialCard(props: TestimonialCardProps): JSX.Element;
