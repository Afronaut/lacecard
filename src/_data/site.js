// src/_data/site.js
//
// All configuration should be here. Everything from layouts and
// partials read from `site.*`. Avoid literal URLs, names, font stacks
// etc. Change your site's identity by editing this file, not the templates.

export default {
  title: "Lace Card",
  description: "A blog by siddFinch",
  url: process.env.SITE_URL || process.env.URL || "https://lacecard.siddfinch.dev", // no trailing slash
  language: "en",
  // IndieWeb author h-card. Used in the footer, /about, and post bylines.
  // See https://indieweb.org/h-card
  author: {
    name: "siddFinch",
    url: "https://siddfinch.dev",
    photo: "/assets/images/lacecard-button.png",
    email: "hello@siddfinch.dev",
    bio: "I'm no good at bios.",
    // rel="me" links. Used to verify your identity across sites (e.g. for
    // IndieAuth) and rendered in <head> and the footer h-card.
    relMe: ["https://github.com/Afronaut", "https://siddfinch.sprout.spot"]
    
  },

  seo: {
    ogImageDefault: "https://sidd.sproutling.site/assets/icons/lacecard-preview.png",
    // Turn this on if you want twitter:card meta tags too. Open Graph
    // covers most readers (including Mastodon/the fediverse) on its own.
    twitterCardFallback: false
  },

  // Number of posts to show on the homepage
  homepagePostsLimit: 10,

  // Source repo. Used by the hero's "Learn more" link, the colophon, and
  // the footer's "Source" link. Point this at your own fork once you have
  // one.
  repoUrl: "https://github.com/Afronaut/lacecard/",

  webmention: {
    enabled: true,
    // Works identically with webmention.io or a self-hosted mirror
    // (e.g. webmention.folk.zone). Set these values here or with
    // environment variables.
    endpoint: process.env.WEBMENTION_ENDPOINT || "https://webmention.folk.zone/lacecard.siddfinch.dev/webmention",
    fetchApiBase: process.env.WEBMENTION_API_BASE || "https://webmention.folk.zone/api/mentions.jf2",
    domain: process.env.WEBMENTION_DOMAIN || "https://lacecard.siddfinch.dev",
    // Never hardcode this. Set WEBMENTION_IO_TOKEN in your environment
    // (locally in `.env`, in Netlify's dashboard for production).
    token: process.env.WEBMENTION_IO_TOKEN
  },

  feed: {
    enabled: true,
    formats: ["rss", "json"] // drop whichever you don't want
  },

  fonts: {

    // Old Style body / Humanist headers. A system font stack so there's
    // zero font loading and zero layout shift. See README.md "Fonts" for
    // how to swap in a Google/Bunny Fonts stack instead.
    body: "'Sriracha', handwriting",
    heading: "'Almendra SC', serif",
    monospace: "ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace"
  },

  theme: {
    // Color palette and design tokens. Edit these to customize your site's
    // appearance. All CSS variables in 01-variables.css.njk reference these values.
    light: {
      bg: "#ffffff",
      bgSecondary: "#f4f4f5",
      font: "#854D27",
      primary: "#368a81ff",
      lightGrey: "#b18748ff",
      grey: "#855427ff",
      darkGrey: "#6d3c1bff",
      error: "#dc2626",
      success: "#16a34a",
      linkVisited: "#996338ff",
      linkHover: "#9c630eff"
    },
    dark: {
      bg: "#ffffff",
      bgSecondary: "#f4f4f5",
      font: "#854D27",
      primary: "#368a81ff",
      lightGrey: "#b18748ff",
      grey: "#855427ff",
      darkGrey: "#6d3c1bff",
      error: "#dc2626",
      success: "#16a34a",
      linkVisited: "#996338ff",
      linkHover: "#b18748ff"
    }
  },

  license: {
    // AGPL-3.0-or-later: a copyleft license. If you modify this starter
    // and distribute it (including running it as a network service), you
    // must share your changes under the same license. See the full text at
    // the URL below.
    name: "AGPL-3.0-or-later",
    url: "https://www.gnu.org/licenses/agpl-3.0.html"
  },

  credits: {
    madeBy: "siddFinch",
    madeByUrl: "https://siddfinch.dev",
    project: "Lace Card",
    projectUrl: "https://lacecard.siddfinch.dev"
  }
};
