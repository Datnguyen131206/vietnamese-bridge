import * as React from 'react';
/** Booking-flow progress with the running total pinned alongside. */
export interface StepProgressProps{ steps?: string[]; current?: number; total?: React.ReactNode; onStep?: (i: number)=>void; style?: React.CSSProperties }
export function StepProgress(props: StepProgressProps): JSX.Element;
