import assert from "node:assert/strict";
import vm from "node:vm";
import { describe, it } from "node:test";
import { CRAWLER_ATTRIBUTE, CRAWLER_GLOBAL, buildCrawlerSignalScript } from "../src/signal.js";

type FakeRoot = { attributes: Record<string, string>; setAttribute: (name: string, value: string) => void };
type FakeWindow = Record<string, unknown>;

function makeRoot(): FakeRoot {
  const attributes: Record<string, string> = {};

  return {
    attributes,
    setAttribute: (name, value) => {
      attributes[name] = value;
    },
  };
}

describe("buildCrawlerSignalScript", () => {
  it("uses stable public names", () => {
    assert.equal(CRAWLER_GLOBAL, "__SSSG_CRAWLING__");
    assert.equal(CRAWLER_ATTRIBUTE, "data-sssg-crawling");
  });

  it("sets the global flag and the root attribute when <html> already exists", () => {
    const root = makeRoot();
    const window: FakeWindow = {};
    vm.runInNewContext(buildCrawlerSignalScript(), { window, document: { documentElement: root } });

    assert.equal(window[CRAWLER_GLOBAL], true);
    assert.deepEqual(root.attributes, { [CRAWLER_ATTRIBUTE]: "" });
  });

  it("waits for <html> to appear when the script runs before the document is built", () => {
    const root = makeRoot();
    const window: FakeWindow = {};
    const document: { documentElement: FakeRoot | null } = { documentElement: null };
    let notify: () => void = () => {};
    let disconnected = false;

    class FakeObserver {
      constructor(callback: () => void) {
        notify = callback;
      }

      observe(target: unknown, options: unknown): void {
        assert.equal(target, document);
        assert.equal(JSON.stringify(options), JSON.stringify({ childList: true }));
      }

      disconnect(): void {
        disconnected = true;
      }
    }

    vm.runInNewContext(buildCrawlerSignalScript(), { window, document, MutationObserver: FakeObserver });

    assert.equal(window[CRAWLER_GLOBAL], true, "the global must be set immediately");
    assert.deepEqual(root.attributes, {});

    notify();
    assert.equal(disconnected, false, "keeps observing while <html> is still missing");

    document.documentElement = root;
    notify();
    assert.deepEqual(root.attributes, { [CRAWLER_ATTRIBUTE]: "" });
    assert.equal(disconnected, true);
  });

  it("escapes custom names safely", () => {
    const root = makeRoot();
    const window: FakeWindow = {};
    vm.runInNewContext(buildCrawlerSignalScript('a"b', "data-x'y"), { window, document: { documentElement: root } });

    assert.equal(window['a"b'], true);
    assert.deepEqual(root.attributes, { "data-x'y": "" });
  });
});
