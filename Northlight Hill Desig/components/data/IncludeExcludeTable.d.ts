import * as React from 'react';
/** Side-by-side inclusions and exclusions. Absolute clarity is the point. */
export interface IncludeExcludeTableProps{ included?: string[]; excluded?: string[]; includedLabel?: string; excludedLabel?: string; style?: React.CSSProperties }
export function IncludeExcludeTable(props: IncludeExcludeTableProps): JSX.Element;
