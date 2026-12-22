import * as React from 'react';
/** Real Weddings entry. */
export interface CaseStudyCardProps{ title: string; src?: string; guests?: number|string; season?: string; setting?: string; href?: string; style?: React.CSSProperties }
export function CaseStudyCard(props: CaseStudyCardProps): JSX.Element;
