// Minimal client-rendered "SPA", shaped like a Vite production build (single ES module).
const root = document.getElementById("root");
const route = location.pathname.replace(/\/$/, "") || "/";
const pages = { "/": "Home page", "/about": "About page" };
const user = route.match(/^\/users\/(\d+)$/);
const title = user ? "User " + user[1] : pages[route] || "Not found";
// Mirrors the documented consumer pattern: extra content while crawling, interactive content otherwise.
const isCrawler = window.__SSSG_CRAWLING__ === true;
const markerAttribute = document.documentElement.hasAttribute("data-sssg-crawling");
const extra = isCrawler ? '<p class="crawler-only" data-attribute="' + markerAttribute + '">Additional content for crawlers</p>' : "<button>Buy now</button>";
root.innerHTML = "<main><h1>" + title + "</h1>" + extra + "</main>";
