import * as React from 'react';
/** Form row: visible label above, control, then hint or icon+text error. */
export interface FieldProps{ label: string; htmlFor?: string; hint?: string; error?: string; required?: boolean; children?: React.ReactNode; style?: React.CSSProperties }
export function Field(props: FieldProps): JSX.Element;
