# raccolta
raccolta: the act of gathering or picking, and also a "collection," as in a set of things, otherwise known as my highlighted body of work.

## Run it

You need Node 22.12 or later.

```sh
npm install
npm run dev     # a local site that reloads as you edit
npm run build   # the finished site, in dist/
npm run check   # Campo's lint rules, then its setup and page checks
```

## How it fits together

[Eleventy](https://www.11ty.dev) turns the templates in `src/` into HTML pages.
[Vite](https://vite.dev) then bundles the CSS and JavaScript those pages use.
The look comes from the Campo design system, installed from npm, with
[Web Awesome](https://webawesome.com) components.

| File | Job |
| --- | --- |
| `src/index.njk` | The home page |
| `src/work/` | One file per case study: `vela.njk` becomes `/work/vela/` |
| `src/_includes/base.njk` | The HTML around every page |
| `src/assets/site.css` | Loads the font and Campo, then the page layout |
| `src/about.njk`, `src/resume.njk` | The about page and the resume |
| `src/_includes/case.njk` | Adds the link to the next case study under each one |
| `src/assets/vela/` | A case study's images, as WebP. Each one has its own folder |
| `netlify.toml` | How Netlify checks and builds the site, and the redirects from the old portfolio's addresses |
| `src/assets/main.js` | Loads each component the site uses |

Pages sit on Campo's page grid, `campo-page-grid`: 4 columns on a phone, 8 on a
tablet, 12 when wide. The `case-*` classes in `site.css` place a case study on
it, so the next one can reuse them.

To use a new component, add its import to `main.js`. `npm run check` fails if
you forget. It also reads the templates, and fails on a wrong icon name, an
unsupported button style, a raw color or two links with one name that go to
different places.

Netlify runs the same check before every build, so a page that fails it isn't
deployed.

Upgrade every `@campo-design` package together. A mix of old and new versions
can fail to install, or lose its backgrounds with no error.
