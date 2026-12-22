import * as React from 'react';
export interface GalleryItem{ src?: string; alt?: string; caption?: string; ratio?: string; label?: string }
/** Lazy gallery grid with an Esc/arrow-key lightbox. */
export interface GalleryGridProps{ items?: GalleryItem[]; columns?: number; style?: React.CSSProperties }
export function GalleryGrid(props: GalleryGridProps): JSX.Element;
