Technical spec table — square corners, zebra rows, tabular numerals.

```jsx
<DataTable columns={[{key:'spec',label:'Spec'},{key:'v',label:'Value',numeric:true}]} rows={rows} />
```

Below 768px pass `stacked`; horizontal scrolling tables are banned.
