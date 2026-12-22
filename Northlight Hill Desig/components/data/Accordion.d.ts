import * as React from 'react';
export interface AccordionItem{ id: string; q: string; a: React.ReactNode }
/** Multi-open accordion; every item has an anchor id so a single answer is linkable. */
export interface AccordionProps{ items?: AccordionItem[]; defaultOpen?: string[]; style?: React.CSSProperties }
export function Accordion(props: AccordionProps): JSX.Element;
