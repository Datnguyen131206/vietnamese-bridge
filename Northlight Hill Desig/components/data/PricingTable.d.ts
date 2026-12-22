import * as React from 'react';
/** Season × day pricing matrix; peak cells are washed with --ember-100. */
export interface PricingTableProps{
  seasons?: string[]; days?: string[];
  /** Keyed "<season>|<day>". */
  prices?: Record<string,string>;
  /** Pairs [season, day] to flag as peak. */
  peak?: [string,string][];
  note?: string; style?: React.CSSProperties;
}
export function PricingTable(props: PricingTableProps): JSX.Element;
