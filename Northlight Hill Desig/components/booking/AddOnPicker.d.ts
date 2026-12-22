import * as React from 'react';
export interface AddOn{ id: string; label: string; price: string; amount?: number }
/** Multi-select add-on grid; prices are visible on every tile. */
export interface AddOnPickerProps{ options?: AddOn[]; value?: string[]; onChange?: (ids: string[])=>void; style?: React.CSSProperties }
export function AddOnPicker(props: AddOnPickerProps): JSX.Element;
