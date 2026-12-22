import * as React from 'react';
export interface TimelineItem{ time: string; title: string; note?: string }
/** Run-of-day schedule. */
export interface TimelineProps{ items?: TimelineItem[]; horizontal?: boolean; style?: React.CSSProperties }
export function Timeline(props: TimelineProps): JSX.Element;
