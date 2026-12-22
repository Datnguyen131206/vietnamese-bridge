import * as React from 'react';
export interface ComparisonRow{ label: string; values: React.ReactNode[] }
/** Comparison against banquet halls and out-of-town venues. */
export interface ComparisonTableProps{ rows?: ComparisonRow[]; columns?: string[]; ourIndex?: number; style?: React.CSSProperties }
export function ComparisonTable(props: ComparisonTableProps): JSX.Element;
