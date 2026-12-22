import * as React from 'react';
/** EN / FR / ZH / VI switcher; each language names itself. */
export interface LanguageSwitcherProps{ value?: 'en'|'fr'|'zh'|'vi'; onChange?: (code: string)=>void; onDark?: boolean; style?: React.CSSProperties }
export function LanguageSwitcher(props: LanguageSwitcherProps): JSX.Element;
