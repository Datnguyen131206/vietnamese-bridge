import * as React from 'react';
/**
 * Aspect-locked image frame.
 * @startingPoint section="Media" subtitle="Ratio-locked frames, captions, gallery" viewport="700x300"
 */
export interface PhotoProps{
  src?: string; alt?: string;
  ratio?: 'hero'|'wide'|'square'|'portrait'|'tall'|'pano'|string;
  radius?: string; cover?: boolean;
  /** Text shown in the placeholder state. */
  label?: string;
  style?: React.CSSProperties;
}
export function Photo(props: PhotoProps): JSX.Element;
