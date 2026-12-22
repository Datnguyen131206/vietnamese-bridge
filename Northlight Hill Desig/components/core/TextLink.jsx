import React from 'react';

/** Inline link. Underline is always visible — colour alone fails WCAG 1.4.1. */
export function TextLink({href,quiet=false,onDark=false,children,style,...rest}){
  return React.createElement('a',{href,style:{
    color:onDark?'#fff':(quiet?'var(--ink)':'var(--action)'),
    textDecoration:'underline',textUnderlineOffset:'.18em',
    textDecorationThickness:'1px',textDecorationColor:quiet?'var(--n-300)':'currentColor',...style},...rest},children);
}
