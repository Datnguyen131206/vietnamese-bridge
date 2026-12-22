import * as React from 'react';
export interface FooterColumn{ title: string; items: string[] }
/** Dark sky-800 footer: contact, services, info, newsletter + language. */
export interface FooterProps{ columns?: FooterColumn[]; lang?: string; onLang?: (c: string)=>void; style?: React.CSSProperties }
export function Footer(props: FooterProps): JSX.Element;
