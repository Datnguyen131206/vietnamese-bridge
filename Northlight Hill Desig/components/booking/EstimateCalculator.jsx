import React from 'react';
import {Card} from '../core/Card.jsx';
import {Select} from '../forms/Select.jsx';
import {Field} from '../forms/Field.jsx';
import {GuestCountSlider} from '../forms/GuestCountSlider.jsx';
import {AddOnPicker} from './AddOnPicker.jsx';
import {Button} from '../core/Button.jsx';

const BASE={'Peak (Jun\u2013Sep)':9800,'Shoulder (Apr\u2013May, Oct)':7400,'Winter (Nov\u2013Mar)':6400};
const DAY={Saturday:1,Friday:.85,Sunday:.8,Weekday:.65};
const ADDONS=[
  {id:'firepit',label:'Fire pit + wood',price:'$250',amount:250},
  {id:'tents',label:'Two bell tents',price:'$360',amount:360},
  {id:'shuttle',label:'Shuttle from downtown',price:'$780',amount:780},
  {id:'ceremony',label:'Second ceremony site',price:'$400',amount:400},
];
const money=n=>'$'+n.toLocaleString('en-CA');

/** Live estimate. Total updates on every change and is never hidden behind a step. */
export function EstimateCalculator({addons=ADDONS,style}){
  const [season,setSeason]=React.useState(Object.keys(BASE)[0]);
  const [day,setDay]=React.useState('Saturday');
  const [guests,setGuests]=React.useState(140);
  const [picked,setPicked]=React.useState(['firepit']);
  const base=Math.round(BASE[season]*DAY[day]);
  const per=guests>160?Math.round((guests-160)*14):0;
  const extras=addons.filter(a=>picked.includes(a.id)).reduce((s,a)=>s+(a.amount||0),0);
  const total=base+per+extras;
  const row=(l,v,strong)=>React.createElement('div',{style:{display:'flex',justifyContent:'space-between',
    gap:'var(--s-4)',padding:'.55rem 0',borderTop:'1px solid var(--border)',
    fontWeight:strong?'var(--w-semibold)':'var(--w-body)',fontSize:strong?'var(--t-body)':'var(--t-body-sm)'}},
    React.createElement('span',{style:{color:strong?'var(--ink)':'var(--fg-muted)'}},l),
    React.createElement('span',{className:'tabular',style:{fontVariantNumeric:'tabular-nums'}},v));
  return React.createElement(Card,{badge:'\u2726',style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',
    gap:'var(--s-6)',padding:'var(--s-6)',...style}},
    React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'var(--s-4)'}},
      React.createElement(Field,{label:'Season'},
        React.createElement(Select,{value:season,onChange:e=>setSeason(e.target.value),options:Object.keys(BASE)})),
      React.createElement(Field,{label:'Day'},
        React.createElement(Select,{value:day,onChange:e=>setDay(e.target.value),options:Object.keys(DAY)})),
      React.createElement(GuestCountSlider,{value:guests,onChange:setGuests})),
    React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'var(--s-4)'}},
      React.createElement(AddOnPicker,{options:addons,value:picked,onChange:setPicked,
        style:{gridTemplateColumns:'1fr'}}),
      React.createElement('div',null,
        row('Venue, '+day.toLowerCase(),money(base)),
        per?row('Guests over 160',money(per)):null,
        extras?row('Add-ons',money(extras)):null,
        row('Estimate +GST',money(total),true)),
      React.createElement(Button,{fullWidth:true},'Send this estimate to us')));
}
