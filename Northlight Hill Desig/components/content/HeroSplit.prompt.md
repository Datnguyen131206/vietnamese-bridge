The homepage hero. Copy sits on the light field at left; the photograph sweeps in from the right behind the `--r-hero-arc` curve.

```jsx
<HeroSplit src="/assets/images/hero-meadow.png" arrows
  header={<Header overlay sub="VENUE · STURGEON COUNTY AB" />}
  aside={<BookingWidget/>}
  footerBar={<TrustBar tone="dark" items={facts}/>}>
  <Eyebrow glyph="✦">Sturgeon County · Treaty 6</Eyebrow>
  <h1>…</h1>
</HeroSplit>
```

The header goes in the `header` slot so it sits on the photograph; the page must not
render a second one above it.

The copy column is capped at 36% so it stays clear of the sweep's waist, and below
1100px (`stackAt`) the layout becomes a photo band above the copy. Both exist so copy
never lands on the photograph — never "fix" an overlap here by adding a scrim.

Use `Hero` instead when the copy must sit ON the photograph — that case requires a scrim.
