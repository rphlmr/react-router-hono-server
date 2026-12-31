---
"react-router-hono-server": major
---

Require Hono `^5.0.5` and install the standalone runtime adapters with the server. Upgrade `hono` alongside `react-router-hono-server`.

Remove the Deno adapter and the `runtime: "deno"` option. Deno apps can stay on 4.x with Hono 4 or switch to Node.js, Bun, Cloudflare Workers, or AWS Lambda before upgrading.

Return the running Bun server in production so the default export does not start a second listener on the same port.

Update the optional `ws` peer to `^8.23.4` for WebSockets on Node and in Bun development.

`reveal` now reads the runtime from the Hono plugin call in `vite.config.ts`. If it cannot resolve the runtime statically, it stops before writing the server entry.

Update the Cloudflare setup to Vite plugin v2 and the `cf` CLI. If upgrading that plugin, [migrate your Wrangler configuration](https://developers.cloudflare.com/workers/vite-plugin/v2-beta/) to `cloudflare.config.ts` and deploy the build with `cf deploy --prebuilt`.

Check custom routes and middleware against the [Hono 5 migration guide](https://hono.dev/docs/guides/migrating-to-v5).

- Reissue cookies signed by Hono 4. Users with sessions backed by those cookies may need to sign in again.
- Hono is ESM-only. Move direct adapter imports to separate packages, for example from `hono/bun` to `@hono/bun`.
- `await c.req.json()` now yields `unknown` by default. Values in `c.req.query()` and `c.req.queries()` can be `undefined`.
- `c.json(undefined)` now throws. Use `c.body(null, 204)` for an empty response.
- Hono passes thrown strings and plain objects to `onError` as `err.cause`.
- Replace patterns like `/files/*/:name?` with explicit routes. Optional parameters can no longer follow a wildcard directly.
- Replace `app.mount()` with the `hono/mount` middleware and `app.fire()` with `fire(app)` from `@hono/service-worker`. Use the `hono/route` helpers for `routePath` and `matchedRoutes`.
