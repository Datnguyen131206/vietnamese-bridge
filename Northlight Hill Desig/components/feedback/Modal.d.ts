import * as React from 'react';
/** Modal dialog: Esc closes, scroll locks, focus returns to the trigger. */
export interface ModalProps{ open?: boolean; title: string; onClose?: ()=>void; width?: string; children?: React.ReactNode; footer?: React.ReactNode }
export function Modal(props: ModalProps): JSX.Element|null;
