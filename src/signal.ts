export const CRAWLER_GLOBAL = "__SSSG_CRAWLING__";
export const CRAWLER_ATTRIBUTE = "data-sssg-crawling";

export function buildCrawlerSignalScript(globalName: string = CRAWLER_GLOBAL, attribute: string = CRAWLER_ATTRIBUTE): string {
  return `(function () {
  window[${JSON.stringify(globalName)}] = true;

  var mark = function () {
    var root = document.documentElement;
    if (!root) {
      return false;
    }

    root.setAttribute(${JSON.stringify(attribute)}, "");

    return true;
  };

  if (!mark()) {
    var observer = new MutationObserver(function () {
      if (mark()) {
        observer.disconnect();
      }
    });

    observer.observe(document, { childList: true });
  }
})();`;
}
