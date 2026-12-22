import * as React from 'react';
/** Multi-line input; 20px container radius because it is a box, not a control pill. */
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement>{ error?: boolean }
export function Textarea(props: TextareaProps): JSX.Element;
