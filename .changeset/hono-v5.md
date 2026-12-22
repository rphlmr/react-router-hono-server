---
"react-router-hono-server": major
---

Require Hono `^5.0.5` and install the standalone runtime adapters with the server. Upgrade `hono` alongside `react-router-hono-server`.

Remove the Deno adapter and the `runtime: "deno"` option. Deno apps can stay on 4.x with Hono 4 or switch to Node.js, Bun, Cloudflare Workers, or AWS Lambda before upgrading.

Return the running Bun server in production so the default export does not start a second listener on the same port.

Check custom routes and middleware against the [Hono 5 migration guide](https://hono.dev/docs/guides/migrating-to-v5).

- Reissue cookies signed by Hono 4. Users with sessions backed by those cookies may need to sign in again.
- Hono is ESM-only. Move direct adapter imports to separate packages, for example from `hono/bun` to `@hono/bun`.
- `await c.req.json()` now yields `unknown` by default. Values in `c.req.query()` and `c.req.queries()` can be `undefined`.
- `c.json(undefined)` now throws. Use `c.body(null, 204)` for an empty response.
- Hono passes thrown strings and plain objects to `onError` as `err.cause`.
- Replace patterns like `/files/*/:name?` with explicit routes. Optional parameters can no longer follow a wildcard directly.
- Replace `app.mount()` with the `hono/mount` middleware and `app.fire()` with `fire(app)` from `@hono/service-worker`. Use the `hono/route` helpers for `routePath` and `matchedRoutes`.
