// src/_data/nav.js
//
// Drives the site nav. Nothing about page order or labels is hardcoded
// in partials/nav.njk. Adding a new slash page is: create the Markdown
// file, add one entry here.

export default [
  { title: "Main Site", url: "https://siddfinch.dev/", order: 1, icon: "fa-house" },
  { title: "Home", url: "/", order: 2, icon: "fa-file-lines" },
  { title: "Search", url: "/search/", order: 3, icon:  "fa-magnifying-glass" },
  { title: "About", url: "/about/", order: 4, icon: "fa-user" },
  { title: "Guestbook", url: "/guestbook/", order: 5, icon: "fa-envelope" },
  { title: "Community", url: "/community/", order: 6, icon: "fa-book-open" },
  { title: "RSS Feed", url: "/feed.xml", order: 7, icon: "fa-rss" }
];
