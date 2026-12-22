import * as React from 'react';
/**
 * Inline alert / toast. Four kinds, each with an icon as well as a colour.
 * @startingPoint section="Feedback" subtitle="Alerts, empty states, modal" viewport="700x340"
 */
export interface AlertProps{ kind?: 'info'|'success'|'warning'|'error'; title?: string; onDismiss?: ()=>void; children?: React.ReactNode; style?: React.CSSProperties }
export function Alert(props: AlertProps): JSX.Element;
