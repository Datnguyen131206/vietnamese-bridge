import * as React from 'react';
import {AddOn} from './AddOnPicker';
/**
 * Multi-input estimate widget with a live total. Persist state to the URL query
 * string so a couple can send the estimate to parents.
 * @startingPoint section="Booking" subtitle="Live estimate calculator" viewport="1120x560"
 */
export interface EstimateCalculatorProps{ addons?: AddOn[]; style?: React.CSSProperties }
export function EstimateCalculator(props: EstimateCalculatorProps): JSX.Element;
