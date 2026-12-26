# raccolta
raccolta: the act of gathering or picking, and also a "collection," as in a set of things, otherwise known as my highlighted body of work.

## Run it

You need Node 22.12 or later.

```sh
npm install
npm run dev     # a local site that reloads as you edit
npm run build   # the finished site, in dist/
npm run check   # Campo's lint rules, then its setup check
```

## How it fits together

[Eleventy](https://www.11ty.dev) turns the templates in `src/` into HTML pages.
[Vite](https://vite.dev) then bundles the CSS and JavaScript those pages use.
The look comes from the Campo design system, installed from npm, with
[Web Awesome](https://webawesome.com) components.

| File | Job |
| --- | --- |
| `src/index.njk` | The home page |
| `src/_includes/base.njk` | The HTML around every page |
| `src/assets/site.css` | Loads the font and Campo, then the page layout |
| `src/assets/main.js` | Loads each component the site uses |

To use a new component, add its import to `main.js`. `npm run check` fails if
you forget. It doesn't check templates for wrong icon names or unsupported
button styles, so look at the page too.
