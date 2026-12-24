import assert from "node:assert/strict";
import test from "node:test";
import { loadContent } from "../../scripts/lib/content.mjs";

const content = await loadContent("/");
const {
  registry,
  localizedRegistry,
  collectSocialShowcaseItems,
  decodeXSnowflakeDate,
  detectSocialPlatform,
  extractSocialCreator,
  filterSocialShowcaseItems,
  normalizeSocialFilters,
} = content;

test("detectSocialPlatform recognizes X, YouTube, Bilibili, and Reddit post URLs", () => {
  assert.equal(
    detectSocialPlatform("https://x.com/levelsio/status/1893350391158292550"),
    "x",
  );
  assert.equal(
    detectSocialPlatform(
      "https://twitter.com/threejs/status/2092016625482605022",
    ),
    "x",
  );
  assert.equal(
    detectSocialPlatform("https://www.youtube.com/watch?v=PWJ1KaR_A70"),
    "youtube",
  );
  assert.equal(detectSocialPlatform("https://youtu.be/PWJ1KaR_A70"), "youtube");
  assert.equal(
    detectSocialPlatform("https://www.bilibili.com/video/BV1RiHk6PECZ/"),
    "bilibili",
  );
  assert.equal(
    detectSocialPlatform(
      "https://www.reddit.com/r/aigamedev/comments/1ys90s9/i_made_a_20minute_browser_game_with_claude_code/",
    ),
    "reddit",
  );
  // Profiles and non-video pages should not be misclassified as posts.
  assert.equal(detectSocialPlatform("https://x.com/levelsio"), null);
  assert.equal(
    detectSocialPlatform(
      "https://www.bilibili.com/toy/clockout-unseen/index.html",
    ),
    null,
  );
  assert.equal(
    detectSocialPlatform("https://github.com/tanuu5/nova-lancer"),
    null,
  );
});

test("decodeXSnowflakeDate and extractSocialCreator derive accurate X and Reddit metadata", () => {
  assert.equal(
    decodeXSnowflakeDate("https://x.com/levelsio/status/1893350391158292550"),
    "2025-02-22",
  );
  assert.equal(
    decodeXSnowflakeDate(
      "https://x.com/felixrieseberg/status/2119925633564463609",
    ),
    "2026-11-09",
  );
  assert.deepEqual(
    extractSocialCreator(
      "https://x.com/levelsio/status/1893350391158292550",
      "x",
    ),
    { creator: "@levelsio", creatorUrl: "https://x.com/levelsio" },
  );
  assert.deepEqual(
    extractSocialCreator(
      "https://www.reddit.com/r/ClaudeAI/comments/1wtcs7k/sample/",
      "reddit",
    ),
    {
      creator: "r/ClaudeAI",
      creatorUrl: "https://www.reddit.com/r/ClaudeAI/",
    },
  );
});

test("collectSocialShowcaseItems merges standalone posts and existing games without duplicates", () => {
  const zhRegistry = localizedRegistry(registry, "zh");
  const enItems = collectSocialShowcaseItems(registry, zhRegistry);
  const zhItems = collectSocialShowcaseItems(zhRegistry, registry);

  assert.equal(enItems.length, zhItems.length);
  assert.ok(
    enItems.length >= 70,
    `Expected >=70 showcase posts, got ${enItems.length}`,
  );

  // Zero duplicate normalized post URLs
  const urls = enItems.map((item) =>
    item.postUrl.toLowerCase().replace(/\/$/, ""),
  );
  assert.equal(new Set(urls).size, urls.length);

  // Every platform has at least one verified post
  for (const platform of ["x", "youtube", "bilibili", "reddit"]) {
    const count = enItems.filter((item) => item.platform === platform).length;
    assert.ok(count > 0, `Missing posts for platform ${platform}`);
  }

  // Both scopes (standalone social-only & linked playable/source games) exist
  const socialOnly = filterSocialShowcaseItems(
    enItems,
    normalizeSocialFilters(new URLSearchParams("scope=social-only")),
  );
  const withGame = filterSocialShowcaseItems(
    enItems,
    normalizeSocialFilters(new URLSearchParams("scope=with-game")),
  );
  assert.ok(socialOnly.length >= 10);
  assert.ok(withGame.length >= 50);

  // Bilingual search matches Chinese Bilibili title even from EN or ZH filters
  const biliMatches = filterSocialShowcaseItems(
    zhItems,
    normalizeSocialFilters(new URLSearchParams("platform=bilibili&q=15小时")),
  );
  assert.equal(biliMatches.length, 1);
  assert.equal(biliMatches[0].id, "youngzi-15h-ai-game-demo-bili");
});
