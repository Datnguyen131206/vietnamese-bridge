import * as React from 'react';
export interface DataColumn{ key: string; label: string; numeric?: boolean }
/**
 * Spec/data table used heavily on Venue and Corporate pages.
 * @startingPoint section="Data" subtitle="Spec tables, pricing matrix, inclusions" viewport="700x340"
 */
export interface DataTableProps{
  columns?: DataColumn[];
  rows?: Record<string,React.ReactNode>[];
  /** Mobile presentation: stacked label/value pairs instead of a scroller. */
  stacked?: boolean;
  caption?: string;
  style?: React.CSSProperties;
}
export function DataTable(props: DataTableProps): JSX.Element;
