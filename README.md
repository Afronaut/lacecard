# Lace Card
## The blog of siddFinch

**Forked from [Brennan.day](https://brennan.day/):**

- Eleventy 3.x, ESM config (`eleventy.config.js`)
- Nunjucks layouts/partials, Markdown content
- [chota.css](https://jenil.github.io/chota/), vendored, with your own
  overrides layered on top
- Inline SVG icons via [`@11ty/font-awesome`](https://github.com/11ty/eleventy-plugin-font-awesome)
  . Zero icon-font requests
- Responsive images via [`@11ty/eleventy-img`](https://www.11ty.dev/docs/plugins/image/)
- RSS + JSON feeds
- Webmentions: sending (passive `<link>` tag) and receiving (build-time
  fetch, cached)
- CSS-only dark mode (`prefers-color-scheme`)
- Build-time search via [Pagefind](https://pagefind.app/). No server,
  no API keys (see [Search](#8-search) for why this starter ships
  Pagefind instead of a hosted search engine)
- Guestbook from 32bit cafe
- Micropub from sparkles
- IndieWeb microformats



## 4. Quickstart

```bash
git clone <this-repo>
cd <this-repo>
npm install
npm start        # dev server at http://localhost:8080
npm run build     # production build to _site/, then indexes it with Pagefind
```



