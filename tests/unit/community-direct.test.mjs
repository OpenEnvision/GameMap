import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import { renderDirectModeSQL } from "../../scripts/community-direct.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));

async function loadDirectClient() {
  const bundle = await build({
    absWorkingDir: root,
    entryPoints: ["website/app/lib/community-direct.ts"],
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
  });
  return import(
    "data:text/javascript;base64," +
      Buffer.from(bundle.outputFiles[0].text).toString("base64")
  );
}

function memoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, value),
    removeItem: (key) => map.delete(key),
  };
}

test("renderDirectModeSQL includes standalone schema by default and guards catalog.memberships", async () => {
  const fresh = await renderDirectModeSQL({
    adminEmail: "mod@example.com",
    withGames: false,
  });
  assert.match(fresh, /create schema if not exists community/i);
  assert.match(
    fresh,
    /create or replace function public\.community_direct_is_moderator/i,
  );
  assert.match(fresh, /to_regclass\('catalog\.memberships'\)/i);

  const upgrade = await renderDirectModeSQL({ upgradeOnly: true });
  assert.doesNotMatch(upgrade, /create schema if not exists community/i);
  assert.match(upgrade, /community_direct_register_upload/i);
});

test("direct client deduplicates concurrent token refreshes", async () => {
  const { createDirectCommunityClient } = await loadDirectClient();
  let refreshCalls = 0;
  const storage = memoryStorage({
    "gamemap.community.direct.session.v1": JSON.stringify({
      accessToken: "expired-token",
      refreshToken: "refresh-1",
      expiresAt: Date.now() - 5000,
      user: { id: "u1", email: "a@example.com" },
    }),
  });
  const fetcher = async (url) => {
    if (String(url).includes("grant_type=refresh_token")) {
      refreshCalls++;
      await new Promise((r) => setTimeout(r, 20));
      return new Response(
        JSON.stringify({
          access_token: "fresh-token",
          refresh_token: "refresh-2",
          expires_in: 3600,
          user: { id: "u1", email: "a@example.com" },
        }),
        { status: 200 },
      );
    }
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  };
  const client = createDirectCommunityClient({
    supabaseUrl: "https://example.supabase.co",
    publishableKey: "sb_publishable_test",
    basePath: "/GameMap/",
    fetcher,
    storage,
  });
  await Promise.all([
    client.request("/submissions"),
    client.request("/submissions"),
    client.request("/submissions"),
  ]);
  assert.equal(refreshCalls, 1);
});

test("direct client rolls back promoted public screenshots when review RPC fails", async () => {
  const { createDirectCommunityClient } = await loadDirectClient();
  const deleted = [];
  const storage = memoryStorage({
    "gamemap.community.direct.session.v1": JSON.stringify({
      accessToken: "mod-token",
      refreshToken: "refresh-1",
      expiresAt: Date.now() + 600_000,
      user: { id: "mod1", email: "mod@example.com" },
    }),
  });
  const fetcher = async (url, init = {}) => {
    const target = String(url);
    if (target.endsWith("/rpc/community_direct_upload_owner")) {
      return new Response(JSON.stringify("author1"), { status: 200 });
    }
    if (target.includes("/community-media-private/")) {
      return new Response(new Uint8Array([1, 2, 3]), { status: 200 });
    }
    if (target.includes("/community-media-public/") && init.method === "POST") {
      return new Response("{}", { status: 200 });
    }
    if (
      target.includes("/community-media-public/") &&
      init.method === "DELETE"
    ) {
      deleted.push(target);
      return new Response("{}", { status: 200 });
    }
    if (target.endsWith("/rpc/community_review")) {
      return new Response(JSON.stringify({ message: "Revision conflict" }), {
        status: 409,
      });
    }
    return new Response("{}", { status: 200 });
  };
  const client = createDirectCommunityClient({
    supabaseUrl: "https://example.supabase.co",
    publishableKey: "sb_publishable_test",
    basePath: "/GameMap/",
    fetcher,
    storage,
  });
  const shot = "a".repeat(64);
  await assert.rejects(
    () =>
      client.request("/moderation/review", {
        method: "POST",
        body: {
          id: "sub1",
          revision: 1,
          approve: true,
          note: "Looks good",
          screenshots: [shot],
        },
      }),
    /Revision conflict/,
  );
  assert.equal(deleted.length, 1);
  assert.ok(deleted[0].endsWith(`/${shot}.webp`));
});

test("direct client syncs games from compact community-games.json before falling back", async () => {
  const { createDirectCommunityClient } = await loadDirectClient();
  const requestedUrls = [];
  const storage = memoryStorage({
    "gamemap.community.direct.session.v1": JSON.stringify({
      accessToken: "mod-token",
      refreshToken: "refresh-1",
      expiresAt: Date.now() + 600_000,
      user: { id: "mod1", email: "mod@example.com" },
    }),
  });
  const fetcher = async (url) => {
    requestedUrls.push(String(url));
    if (String(url) === "/GameMap/community-games.json") {
      return new Response(
        JSON.stringify([
          {
            key: "example:test",
            payload: { title: "Test", url: "/examples/test/" },
          },
        ]),
        { status: 200 },
      );
    }
    return new Response(JSON.stringify({ synced: 1 }), { status: 200 });
  };
  const client = createDirectCommunityClient({
    supabaseUrl: "https://example.supabase.co",
    publishableKey: "sb_publishable_test",
    basePath: "/GameMap/",
    fetcher,
    storage,
  });
  const result = await client.request("/moderation/sync-games", {
    method: "POST",
    body: {},
  });
  assert.deepEqual(result, { synced: 1 });
  assert.ok(requestedUrls.includes("/GameMap/community-games.json"));
  assert.ok(!requestedUrls.some((u) => u.includes("content-manifest.json")));
});
