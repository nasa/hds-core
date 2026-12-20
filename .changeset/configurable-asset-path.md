---
'@nasa-hds/core': minor
---

Add `$hds-asset-path` so Sass users can serve HDS fonts and images from anywhere

Every `url()` HDS emits used a hardcoded `../assets` path, so a site compiling from Sass had to copy the `assets/` folder one directory above its stylesheet. Three new public Sass variables in `_hds-config.scss` make the location configurable:

```scss
@use '@nasa-hds/core/scss' as * with (
  $hds-asset-path: '/hds-core/assets'
);
```

| Variable          | Default                      |
| ----------------- | ---------------------------- |
| `$hds-asset-path` | `'../assets'`                |
| `$hds-image-path` | `'#{$hds-asset-path}/img'`   |
| `$hds-font-path`  | `'#{$hds-asset-path}/fonts'` |

Setting `$hds-asset-path` moves every file `url()` in the bundle: webfonts, USWDS images and HDS icons. `$hds-font-path` alone can point webfonts at a CDN. The compiled CSS in `dist/` is byte-identical at the default value.
