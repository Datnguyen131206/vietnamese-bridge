import * as React from 'react';
export interface SelectOption{ value: string; label: string }
/** Pill select with a custom chevron. */
export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>,'children'>{
  options?: (SelectOption|string)[]; error?: boolean;
}
export function Select(props: SelectProps): JSX.Element;
