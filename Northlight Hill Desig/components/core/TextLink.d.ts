import * as React from 'react';
/** Inline text link with a permanently visible underline. */
export interface TextLinkProps{ href?: string; quiet?: boolean; onDark?: boolean; children?: React.ReactNode; style?: React.CSSProperties }
export function TextLink(props: TextLinkProps): JSX.Element;
