import * as React from 'react';
/**
 * Service-line card. The starting price is shown here, not hidden behind a click.
 * @startingPoint section="Page sections" subtitle="Service cards, stats, process, CTA" viewport="1120x520"
 */
export interface ServiceCardProps{
  line?: 'a'|'b'|'c'|'d';
  title: string; blurb: string;
  /** e.g. "$6,400 +GST" */
  from?: string;
  src?: string; tag?: string; href?: string;
  style?: React.CSSProperties;
}
export function ServiceCard(props: ServiceCardProps): JSX.Element;
