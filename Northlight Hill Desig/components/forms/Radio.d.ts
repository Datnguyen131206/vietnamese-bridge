import * as React from 'react';
/** Single-choice control. */
export interface RadioProps{ label: React.ReactNode; description?: string; name?: string; value?: string; checked?: boolean; onChange?: (e: React.ChangeEvent<HTMLInputElement>)=>void; disabled?: boolean; style?: React.CSSProperties }
export function Radio(props: RadioProps): JSX.Element;
