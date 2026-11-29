# @arbiseeos/sssg

## 1.1.0

### Minor Changes

- 1844b4d: Signal crawl mode to the crawled app. While a route is rendered, `window.__SSSG_CRAWLING__` is `true` and `<html>` carries a `data-sssg-crawling` attribute (removed before the HTML is saved), so components can render crawler-only content or skip interactive-only UI.

## 1.0.0

### Major Changes

- 0a41ead: initial version
