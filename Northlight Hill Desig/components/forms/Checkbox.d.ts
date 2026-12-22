import * as React from 'react';
/** Multi-select control. The drawn box is 22px; the label row guarantees 44px of touch. */
export interface CheckboxProps{ label: React.ReactNode; description?: string; checked?: boolean; onChange?: (e: React.ChangeEvent<HTMLInputElement>)=>void; disabled?: boolean; style?: React.CSSProperties }
export function Checkbox(props: CheckboxProps): JSX.Element;
