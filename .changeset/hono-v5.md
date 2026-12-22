---
"react-router-hono-server": major
---

Require Hono `^5.0.5` and install the standalone runtime adapters with the server. Upgrade `hono` alongside `react-router-hono-server`.

Remove the Deno adapter and the `runtime: "deno"` option. Deno apps can stay on 4.x with Hono 4 or switch to Node.js, Bun, Cloudflare Workers, or AWS Lambda before upgrading.

Return the running Bun server in production so the default export does not start a second listener on the same port.
