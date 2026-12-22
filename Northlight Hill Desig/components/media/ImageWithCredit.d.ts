import * as React from 'react';
export interface Credit{ role: string; name: string; href?: string }
/** Figure with caption and linked vendor credits. */
export interface ImageWithCreditProps{ src?: string; alt?: string; ratio?: string; caption?: string; credits?: Credit[]; style?: React.CSSProperties }
export function ImageWithCredit(props: ImageWithCreditProps): JSX.Element;
