import * as React from 'react';
/** Range control tied to the glasshouse seated capacity, with a plain-language warning. */
export interface GuestCountSliderProps{ value?: number; min?: number; max?: number; step?: number; seatedCap?: number; onChange?: (n: number)=>void; style?: React.CSSProperties }
export function GuestCountSlider(props: GuestCountSliderProps): JSX.Element;
