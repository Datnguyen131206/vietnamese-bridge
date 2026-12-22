// Loads this design system into the template. In a consuming project, point
// base at the bound DS folder relative to this file (e.g. '_ds/<folder>' at
// the project root, '../_ds/<folder>' one level down) — one line to edit.
//
// Trimmed 2026-12-18 for page speed:
//  - styles.css is not loaded: it only @imports the same token files listed
//    below, so every token file was being fetched/parsed twice.
//  - _ds_bundle.js (122 KB of React components) is not loaded: none of the
//    live pages use a design-system component. If a page starts using one,
//    set LOAD_BUNDLE to true.
(() => {
  const base = '../..';
  const LOAD_BUNDLE = false;
  for (const p of ["tokens/fonts.css","tokens/colors.css","tokens/typography.css","tokens/spacing.css","tokens/layout.css","tokens/radius.css","tokens/elevation.css","tokens/motion.css","tokens/base.css","tokens/footer.css"]) {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = base + '/' + p;
    document.head.appendChild(l);
  }
  if (!LOAD_BUNDLE) return;
  const s = document.createElement('script');
  s.src = base + '/_ds_bundle.js';
  s.onerror = () => console.error('ds-base.js: failed to load ' + s.src + ' — if this is a consuming project, point the base line in ds-base.js at the bound _ds/<folder> tree relative to this page (e.g. _ds/<folder> at the project root, ../_ds/<folder> one level down); in a fresh design system this can just mean the bundle is not compiled yet');
  document.head.appendChild(s);
})();
