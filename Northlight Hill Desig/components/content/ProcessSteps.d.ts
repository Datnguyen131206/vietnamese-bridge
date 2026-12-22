import * as React from 'react';
export interface ProcessStep{ title: string; text: string }
/** Four-step "how it works" sequence. */
export interface ProcessStepsProps{ steps?: ProcessStep[]; onDark?: boolean; style?: React.CSSProperties }
export function ProcessSteps(props: ProcessStepsProps): JSX.Element;
