// src/_data/site.js
//
// All configuration should be here. Everything from layouts and
// partials read from `site.*`. Avoid literal URLs, names, font stacks
// etc. Change your site's identity by editing this file, not the templates.

export default {
  title: "Lace Card",
  description: "A blog by siddFinch",
  url: "https://lacecard.siddfinch.dev", // no trailing slash
  language: "en",

  // IndieWeb author h-card. Used in the footer, /about, and post bylines.
  // See https://indieweb.org/h-card
  author: {
    name: "siddFinch",
    url: "https://lacecard.siddfinch.dev",
    photo: "/assets/images/author.jpg",
    email: "hello@siddfinch.dev",
    bio: "I'm no good at bios.",
    // rel="me" links. Used to verify your identity across sites (e.g. for
    // IndieAuth) and rendered in <head> and the footer h-card.
    relMe: ["https://mastodon.social/@you", "https://github.com/you"]
  },

  seo: {
    ogImageDefault: "/assets/images/og-default.png",
    // Turn this on if you want twitter:card meta tags too. Open Graph
    // covers most readers (including Mastodon/the fediverse) on its own.
    twitterCardFallback: false
  },

  nav: true, // whether nav.js entries render in the header/footer
  sidebar: true, // whether the optional <aside> (recent posts, rel=me links) renders

  // Number of posts to show on the homepage
  homepagePostsLimit: 10,

  // Source repo. Used by the hero's "Learn more" link, the colophon, and
  // the footer's "Source" link. Point this at your own fork once you have
  // one.
  repoUrl: "https://github.com/brennanbrown/11ty-Indie-Web-Blog-Starter",

  // The dismissible intro banner shown on the homepage (see
  // partials/hero.njk). Meant to explain the starter to a first-time
  // visitor. Edit or disable it once your own site's copy replaces it.
  // Dismissing it is remembered in localStorage (progressive enhancement:
  // with JS off, it always shows, and there's no dismiss button).
  hero: {
    enabled: false,
    title: "Welcome to the IndieWeb 11ty Starter",
    body: "This is a minimal Eleventy starter for getting into the IndieWeb: microformats, webmentions, RSS, and build-time search, with no client-side JavaScript. Replace this hero and the rest of src/_data/site.js with your own once you're ready.",
    features: "IndieWeb microformats (h-card/h-entry) · sending &amp; receiving webmentions · RSS + JSON feeds · build-time search via Pagefind · CSS-only dark mode · no client-side JavaScript.",
    ctaText: "Read the README",
    ctaUrl: "https://github.com/brennanbrown/11ty-Indie-Web-Blog-Starter#readme"
  },

  webmention: {
    enabled: true,
    // Works identically against webmention.io or a self-hosted mirror
    // (e.g. webmention.folk.zone). Swap these two URLs, the API
    // shape matches either way.
    endpoint: "https://webmention.io/example.com/webmention",
    fetchApiBase: "https://webmention.io/api/mentions.jf2",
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
    body: "'Iowan Old Style', 'Palatino Linotype', 'URW Palladio L', P052, serif",
    heading: "Seravek, 'Gill Sans Nova', Ubuntu, Calibri, 'DejaVu Sans', sans-serif",
    monospace: "ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace"
  },

  theme: {
    // Color palette and design tokens. Edit these to customize your site's
    // appearance. All CSS variables in 01-variables.css.njk reference these values.
    light: {
      bg: "#ffffff",
      bgSecondary: "#f4f4f5",
      font: "#18181b",
      primary: "#1a368aff",
      lightGrey: "#222297ff",
      grey: "#262699ff",
      darkGrey: "#52525b",
      error: "#dc2626",
      success: "#16a34a",
      linkVisited: "#28ad55ff",
      linkHover: "#bb478eff"
    },
    dark: {
      bg: "#18181b",
      bgSecondary: "#27272a",
      font: "#f4f4f5",
      primary: "#6d8cf0",
      lightGrey: "#3f3f46",
      grey: "#52525b",
      darkGrey: "#a1a1aa",
      error: "#f87171",
      success: "#4ade80",
      linkVisited: "#38a134ff",
      linkHover: "#8b329cff"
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
    madeBy: "Brennan Kenneth Brown",
    madeByUrl: "https://brennan.day",
    project: "Berry House",
    projectUrl: "https://berryhouse.ca"
  }
};
