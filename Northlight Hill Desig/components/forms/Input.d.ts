import * as React from 'react';
/** Text input at the INTERACTIVE (pill) radius tier. */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>{ error?: boolean }
export function Input(props: InputProps): JSX.Element;
