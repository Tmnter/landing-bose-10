# landing-bose

Lab Work №10: responsive landing page based on a Figma layout.

- **Variant:** 3, Bose (`v2 Bose` page)
- **Methodology:** BEM + `@layer`
- **Figma mockup:** TODO: link
- **Live demo:** TODO: https://USERNAME.github.io/landing-bose/

Stack: Vite, Pug, SCSS, PostCSS (Autoprefixer), Stylelint, Prettier, Husky, lint-staged. No JavaScript on the page.

## Commands

| Command           | What it does                                               |
| ----------------- | ---------------------------------------------------------- |
| `npm install`     | install dependencies                                       |
| `npm run dev`     | dev server                                                 |
| `npm run build`   | production build to `dist/`                                |
| `npm run preview` | preview the build                                          |
| `npm run lint`    | Stylelint + Prettier check                                 |
| `npm run format`  | format all files with Prettier                             |
| `npm run images`  | AVIF + WebP + JPG from `src/images/source` to `public/img` |

## Project structure

```text
landing-bose/
├── .github/workflows/deploy.yml   # GitHub Pages
├── .husky/pre-commit              # lint-staged
├── public/                        # favicon, optimized images
├── scripts/optimize-images.js
├── src/
│   ├── data/content.js            # texts and arrays of objects for Pug
│   ├── icons/sprite.svg           # SVG sprite (<use>)
│   ├── images/source/             # original photos from Figma
│   ├── pug/
│   │   ├── layout.pug
│   │   ├── index.pug
│   │   ├── includes/              # header, menu, hero, ...
│   │   └── mixins/                # icon, picture, button, field
│   └── styles/                    # see "Style Architecture"
├── index.html                     # empty Vite entry (markup comes from Pug)
└── vite.config.js
```

## BEM blocks

| Block           | Description                                            |
| --------------- | ------------------------------------------------------ |
| `header`        | logo, phone (number shows on hover), burger            |
| `menu-toggle`   | hidden checkbox that opens the menu                    |
| `menu`          | overlay menu                                           |
| `hero`          | full-width image, title, button                        |
| `button`        | modifiers `--outline`, `--light`                       |
| `section-title` | section headings                                       |
| `product-card`  | card in "Recommended" (mixed with `recommended__item`) |
| `recommended`   | places cards on the grid                               |
| `category`      | one tile in the gallery                                |
| `categories`    | asymmetric gallery (`--wide` / `--narrow`)             |
| `benefits`      | "Why buy direct": list and two-column text             |
| `banner`        | bottom full-width banner                               |
| `contacts`      | form and contact links                                 |
| `field`         | input / textarea                                       |
| `footer`        | footer                                                 |
| `icon`          | SVG icon from the sprite                               |

## Style Architecture

```text
src/styles/
├── abstracts/   variables, functions, mixins (no CSS output)
├── reset/       @layer reset
├── base/        @layer base       (custom properties, typography)
├── layout/      @layer layout     (.grid, .section)
├── components/  @layer components (one BEM block = one file)
├── utilities/   @layer utilities  (.u-visually-hidden, .u-text-center)
├── _layers.scss
└── main.scss
```

**Naming:** BEM (`block`, `block__element`, `block--modifier`), checked by Stylelint (`selector-class-pattern`). No IDs, no tag selectors inside blocks, nesting ≤ 3, no `!important`. Blocks do not set their own outer margins or `grid-column`; the parent does it through a mix (`class="product-card recommended__item"`).

**Cascade order:** `reset → base → layout → components → utilities`. A later layer always wins over an earlier one no matter the specificity, so a `utilities` class overrides a `components` rule even if its selector is weaker. Sass does not allow a plain `@layer a, b;` before `@use`, so the order is declared in `_layers.scss`, which is the first `@use` in `main.scss`. There are no unlayered styles.

**Browserslist:** `@layer` needs Chrome 99+, Firefox 97+, Safari 15.4+ (see `.browserslistrc`).

## Grid

CSS Grid, block `.grid` (`layout/_grid.scss`), mobile first, values from SCSS map `$grid`:

| Width | Columns | Column | Gutter | Margin |
| ----- | ------- | ------ | ------ | ------ |
| 320   | 2       | 130px  | 20px   | 20px   |
| 744   | 6       | 80px   | 24px   | 72px   |
| 1260  | 12      | 63px   | 24px   | 120px  |

Columns are `repeat(var(--grid-columns), minmax(0, 1fr))`, `max-width: 1260px`, centered above that. Elements are placed with `grid-column` (for example "Recommended" cards: `2 / span 4` on tablet, `span 4` on desktop). Full-width blocks (`hero`, `banner`) are outside the grid. Add `grid--debug` to any `.grid` to see the columns.

## Screenshots

TODO: PerfectPixel 320 / 744 / 1260, W3C Validator, PageSpeed Mobile and Desktop.
