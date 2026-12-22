import * as React from 'react';
/** Conversion block. `full` dark band · `compact` inline card · `end` page footer band. */
export interface CTABlockProps{
  variant?: 'full'|'compact'|'end';
  eyebrow?: string; title: string; text?: string;
  action?: string; secondary?: string;
  onAction?: ()=>void; style?: React.CSSProperties;
}
export function CTABlock(props: CTABlockProps): JSX.Element;
