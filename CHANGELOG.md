# react-router-hono-server

## 5.0.0

### Major Changes

- [#346](https://github.com/rphlmr/react-router-hono-server/pull/346) [`9041827`](https://github.com/rphlmr/react-router-hono-server/commit/90418270ff4b311e8d68f14d505e328e736fd78f) Thanks [@rphlmr](https://github.com/rphlmr)! - Require Hono `^5.0.5` and install the standalone runtime adapters with the server. Upgrade `hono` alongside `react-router-hono-server`.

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

### Patch Changes

- [#342](https://github.com/rphlmr/react-router-hono-server/pull/342) [`fbce96c`](https://github.com/rphlmr/react-router-hono-server/commit/fbce96c831749fbf85aea8354d8f498c6d195a7b) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump voidzero-dev/setup-vp from 1.22.0 to 1.22.1

## 4.2.0

### Minor Changes

- [#339](https://github.com/rphlmr/react-router-hono-server/pull/339) [`1d13314`](https://github.com/rphlmr/react-router-hono-server/commit/1d1331407c44195ac7df3b1e6cdb480cc0dd316d) Thanks [@rphlmr](https://github.com/rphlmr)! - Require Hono 4.13.23 or newer within 4.x to pick up upstream security fixes.

- [#334](https://github.com/rphlmr/react-router-hono-server/pull/334) [`63fa45a`](https://github.com/rphlmr/react-router-hono-server/commit/63fa45a09832e2a8e652dfe6815fe945eb8dca0e) Thanks [@dependabot](https://github.com/apps/dependabot)! - Require `react-router` and `@react-router/dev` 8.5.3 or newer within 8.x so installs use versions that include the upstream security fixes.

### Patch Changes

- [#335](https://github.com/rphlmr/react-router-hono-server/pull/335) [`92a25ce`](https://github.com/rphlmr/react-router-hono-server/commit/92a25ce2e26fffa57c580913f01f6016b4244739) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20261128.1 to 5.20261129.1

- [#337](https://github.com/rphlmr/react-router-hono-server/pull/337) [`cb77a99`](https://github.com/rphlmr/react-router-hono-server/commit/cb77a99b5d76bcc80d81a2ce3ccbc3d83972ba5f) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump cross-spawn from 6.0.6 to 6.0.10

## 4.1.15

### Patch Changes

- [#332](https://github.com/rphlmr/react-router-hono-server/pull/332) [`53b572a`](https://github.com/rphlmr/react-router-hono-server/commit/53b572a1aeb0630abca0abefbba4a9e8a3fffa51) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @changesets/changelog-github from 1.0.1 to 2.0.0

- [#332](https://github.com/rphlmr/react-router-hono-server/pull/332) [`53b572a`](https://github.com/rphlmr/react-router-hono-server/commit/53b572a1aeb0630abca0abefbba4a9e8a3fffa51) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @changesets/cli from 3.0.3 to 3.1.0

- [#332](https://github.com/rphlmr/react-router-hono-server/pull/332) [`53b572a`](https://github.com/rphlmr/react-router-hono-server/commit/53b572a1aeb0630abca0abefbba4a9e8a3fffa51) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20261125.1 to 5.20261128.1

- [#332](https://github.com/rphlmr/react-router-hono-server/pull/332) [`53b572a`](https://github.com/rphlmr/react-router-hono-server/commit/53b572a1aeb0630abca0abefbba4a9e8a3fffa51) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump hono from 4.13.22 to 4.13.23

- [#332](https://github.com/rphlmr/react-router-hono-server/pull/332) [`53b572a`](https://github.com/rphlmr/react-router-hono-server/commit/53b572a1aeb0630abca0abefbba4a9e8a3fffa51) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump ws from 8.23.0 to 8.23.1

## 4.1.14

### Patch Changes

- [#329](https://github.com/rphlmr/react-router-hono-server/pull/329) [`210fa99`](https://github.com/rphlmr/react-router-hono-server/commit/210fa995a5f5e8cfc63e35d4d6307ecce83eb418) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20261118.1 to 5.20261125.1

- [#331](https://github.com/rphlmr/react-router-hono-server/pull/331) [`db228e1`](https://github.com/rphlmr/react-router-hono-server/commit/db228e19b55d5a6bba9a83f3600ca9bcba32effc) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @hono/node-server from 2.1.9 to 2.1.11

- [#329](https://github.com/rphlmr/react-router-hono-server/pull/329) [`210fa99`](https://github.com/rphlmr/react-router-hono-server/commit/210fa995a5f5e8cfc63e35d4d6307ecce83eb418) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @types/bun from 1.4.4 to 1.4.5

- [#331](https://github.com/rphlmr/react-router-hono-server/pull/331) [`db228e1`](https://github.com/rphlmr/react-router-hono-server/commit/db228e19b55d5a6bba9a83f3600ca9bcba32effc) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @types/node from 24.19.2 to 24.19.4

- [#331](https://github.com/rphlmr/react-router-hono-server/pull/331) [`db228e1`](https://github.com/rphlmr/react-router-hono-server/commit/db228e19b55d5a6bba9a83f3600ca9bcba32effc) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump hono from 4.13.19 to 4.13.22

- [#331](https://github.com/rphlmr/react-router-hono-server/pull/331) [`db228e1`](https://github.com/rphlmr/react-router-hono-server/commit/db228e19b55d5a6bba9a83f3600ca9bcba32effc) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump vite-plus from 1.7.0 to 1.8.0

## 4.1.13

### Patch Changes

- [#327](https://github.com/rphlmr/react-router-hono-server/pull/327) [`ac34fa0`](https://github.com/rphlmr/react-router-hono-server/commit/ac34fa0fae39b85ff3c3422b153e7ead53d5ec6c) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20261116.1 to 5.20261118.1

- [#327](https://github.com/rphlmr/react-router-hono-server/pull/327) [`ac34fa0`](https://github.com/rphlmr/react-router-hono-server/commit/ac34fa0fae39b85ff3c3422b153e7ead53d5ec6c) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @hono/node-server from 2.1.8 to 2.1.9

- [#327](https://github.com/rphlmr/react-router-hono-server/pull/327) [`ac34fa0`](https://github.com/rphlmr/react-router-hono-server/commit/ac34fa0fae39b85ff3c3422b153e7ead53d5ec6c) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump hono from 4.13.18 to 4.13.19

- [#327](https://github.com/rphlmr/react-router-hono-server/pull/327) [`ac34fa0`](https://github.com/rphlmr/react-router-hono-server/commit/ac34fa0fae39b85ff3c3422b153e7ead53d5ec6c) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump vite-plus from 1.6.0 to 1.7.0

## 4.1.12

### Patch Changes

- [#325](https://github.com/rphlmr/react-router-hono-server/pull/325) [`182fa91`](https://github.com/rphlmr/react-router-hono-server/commit/182fa9180a0c76c265a9a4acf5ef033e476b38b8) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20261114.1 to 5.20261116.1

## 4.1.11

### Patch Changes

- [#323](https://github.com/rphlmr/react-router-hono-server/pull/323) [`136db82`](https://github.com/rphlmr/react-router-hono-server/commit/136db82a8b4400af85df668a5bca90d733bf5f61) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20261110.1 to 5.20261114.1

- [#323](https://github.com/rphlmr/react-router-hono-server/pull/323) [`136db82`](https://github.com/rphlmr/react-router-hono-server/commit/136db82a8b4400af85df668a5bca90d733bf5f61) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @hono/node-server from 2.1.6 to 2.1.8

- [#323](https://github.com/rphlmr/react-router-hono-server/pull/323) [`136db82`](https://github.com/rphlmr/react-router-hono-server/commit/136db82a8b4400af85df668a5bca90d733bf5f61) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @playwright/test from 1.65.0 to 1.65.1

- [#323](https://github.com/rphlmr/react-router-hono-server/pull/323) [`136db82`](https://github.com/rphlmr/react-router-hono-server/commit/136db82a8b4400af85df668a5bca90d733bf5f61) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump hono from 4.13.17 to 4.13.18

- [#323](https://github.com/rphlmr/react-router-hono-server/pull/323) [`136db82`](https://github.com/rphlmr/react-router-hono-server/commit/136db82a8b4400af85df668a5bca90d733bf5f61) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump vite-plus from 1.5.1 to 1.6.0

- [#323](https://github.com/rphlmr/react-router-hono-server/pull/323) [`136db82`](https://github.com/rphlmr/react-router-hono-server/commit/136db82a8b4400af85df668a5bca90d733bf5f61) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump ws from 8.22.2 to 8.23.0

## 4.1.10

### Patch Changes

- [#321](https://github.com/rphlmr/react-router-hono-server/pull/321) [`d5f027a`](https://github.com/rphlmr/react-router-hono-server/commit/d5f027a267a776046edbc2168f269f73b32261ce) Thanks [@rphlmr](https://github.com/rphlmr)! - Fix `redirect()` and `getPath()` to recognize only a trailing Single Fetch `.data` suffix and correctly normalize `/_.data` for root and trailing-slash routes. Detect suffixes on the original encoded URL so Hono's path decoding does not misclassify encoded dots, suffixes, or underscores.

  Thanks @trackoor for reporting this in [#320](https://github.com/rphlmr/react-router-hono-server/issues/320).

## 4.1.9

### Patch Changes

- [#318](https://github.com/rphlmr/react-router-hono-server/pull/318) [`427aa84`](https://github.com/rphlmr/react-router-hono-server/commit/427aa8408bb155e5a9abe4fbbc561b3206574448) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20261104.1 to 5.20261110.1

- [#318](https://github.com/rphlmr/react-router-hono-server/pull/318) [`427aa84`](https://github.com/rphlmr/react-router-hono-server/commit/427aa8408bb155e5a9abe4fbbc561b3206574448) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @playwright/test from 1.64.1 to 1.65.0

- [#318](https://github.com/rphlmr/react-router-hono-server/pull/318) [`427aa84`](https://github.com/rphlmr/react-router-hono-server/commit/427aa8408bb155e5a9abe4fbbc561b3206574448) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump hono from 4.13.16 to 4.13.17

- [#318](https://github.com/rphlmr/react-router-hono-server/pull/318) [`427aa84`](https://github.com/rphlmr/react-router-hono-server/commit/427aa8408bb155e5a9abe4fbbc561b3206574448) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump vite-plus from 1.5.0 to 1.5.1

- [#318](https://github.com/rphlmr/react-router-hono-server/pull/318) [`427aa84`](https://github.com/rphlmr/react-router-hono-server/commit/427aa8408bb155e5a9abe4fbbc561b3206574448) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump ws from 8.22.1 to 8.22.2

## 4.1.8

### Patch Changes

- [#315](https://github.com/rphlmr/react-router-hono-server/pull/315) [`ab373e3`](https://github.com/rphlmr/react-router-hono-server/commit/ab373e3d88efe1d24e178a43a25143e4a600d6ae) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20261026.1 to 5.20261104.1

- [#317](https://github.com/rphlmr/react-router-hono-server/pull/317) [`8b2d0ef`](https://github.com/rphlmr/react-router-hono-server/commit/8b2d0ef55d121ae42b403e291396222b13b21ab6) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @hono/node-server from 2.1.5 to 2.1.6

- [#317](https://github.com/rphlmr/react-router-hono-server/pull/317) [`8b2d0ef`](https://github.com/rphlmr/react-router-hono-server/commit/8b2d0ef55d121ae42b403e291396222b13b21ab6) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump hono from 4.13.14 to 4.13.16

- [#317](https://github.com/rphlmr/react-router-hono-server/pull/317) [`8b2d0ef`](https://github.com/rphlmr/react-router-hono-server/commit/8b2d0ef55d121ae42b403e291396222b13b21ab6) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump vite-plus from 1.4.0 to 1.5.0

- [#317](https://github.com/rphlmr/react-router-hono-server/pull/317) [`8b2d0ef`](https://github.com/rphlmr/react-router-hono-server/commit/8b2d0ef55d121ae42b403e291396222b13b21ab6) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump ws from 8.22.0 to 8.22.1

## 4.1.7

### Patch Changes

- [#313](https://github.com/rphlmr/react-router-hono-server/pull/313) [`fcaff9f`](https://github.com/rphlmr/react-router-hono-server/commit/fcaff9f17b5e22f2f9ff76e4ed8c557a24b381e9) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20261024.1 to 5.20261026.1

- [#313](https://github.com/rphlmr/react-router-hono-server/pull/313) [`fcaff9f`](https://github.com/rphlmr/react-router-hono-server/commit/fcaff9f17b5e22f2f9ff76e4ed8c557a24b381e9) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump hono from 4.13.13 to 4.13.14

## 4.1.6

### Patch Changes

- [#311](https://github.com/rphlmr/react-router-hono-server/pull/311) [`1fd9780`](https://github.com/rphlmr/react-router-hono-server/commit/1fd97806a79e20b277eb8597c7848a0512060b95) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20261023.1 to 5.20261024.1

- [#310](https://github.com/rphlmr/react-router-hono-server/pull/310) [`0fed81c`](https://github.com/rphlmr/react-router-hono-server/commit/0fed81c9c93883abdbe64ca9f847ff8b782fbdcc) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump launch-editor from 2.14.1 to 2.14.2

## 4.1.5

### Patch Changes

- [#291](https://github.com/rphlmr/react-router-hono-server/pull/291) [`22dfae0`](https://github.com/rphlmr/react-router-hono-server/commit/22dfae0d01264b9bb2bc39127676e08bbfe9ab7a) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20260927.1 to 5.20261023.1

- [#288](https://github.com/rphlmr/react-router-hono-server/pull/288) [`23e55cd`](https://github.com/rphlmr/react-router-hono-server/commit/23e55cd0f1e8053815530c2ca31d32b88f54cfad) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @hono/node-server from 2.1.1 to 2.1.5

- [#291](https://github.com/rphlmr/react-router-hono-server/pull/291) [`22dfae0`](https://github.com/rphlmr/react-router-hono-server/commit/22dfae0d01264b9bb2bc39127676e08bbfe9ab7a) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @playwright/test from 1.63.0 to 1.64.1

- [#305](https://github.com/rphlmr/react-router-hono-server/pull/305) [`2ab2aca`](https://github.com/rphlmr/react-router-hono-server/commit/2ab2acaa180fc0fcd0c7efb71ee24d14bdb93b4b) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @types/bun from 1.4.2 to 1.4.4

- [#305](https://github.com/rphlmr/react-router-hono-server/pull/305) [`2ab2aca`](https://github.com/rphlmr/react-router-hono-server/commit/2ab2acaa180fc0fcd0c7efb71ee24d14bdb93b4b) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @types/node from 24.13.3 to 24.19.2

- [#291](https://github.com/rphlmr/react-router-hono-server/pull/291) [`22dfae0`](https://github.com/rphlmr/react-router-hono-server/commit/22dfae0d01264b9bb2bc39127676e08bbfe9ab7a) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @types/ws from 8.18.1 to 8.18.2

- [#291](https://github.com/rphlmr/react-router-hono-server/pull/291) [`22dfae0`](https://github.com/rphlmr/react-router-hono-server/commit/22dfae0d01264b9bb2bc39127676e08bbfe9ab7a) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump hono from 4.13.9 to 4.13.13

- [#291](https://github.com/rphlmr/react-router-hono-server/pull/291) [`22dfae0`](https://github.com/rphlmr/react-router-hono-server/commit/22dfae0d01264b9bb2bc39127676e08bbfe9ab7a) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump publint from 0.3.24 to 0.3.25

- [#305](https://github.com/rphlmr/react-router-hono-server/pull/305) [`2ab2aca`](https://github.com/rphlmr/react-router-hono-server/commit/2ab2acaa180fc0fcd0c7efb71ee24d14bdb93b4b) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump react-dom from 19.3.0 to 19.3.1

- [#305](https://github.com/rphlmr/react-router-hono-server/pull/305) [`2ab2aca`](https://github.com/rphlmr/react-router-hono-server/commit/2ab2acaa180fc0fcd0c7efb71ee24d14bdb93b4b) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump react from 19.3.0 to 19.3.1

- [#309](https://github.com/rphlmr/react-router-hono-server/pull/309) [`a72d3a7`](https://github.com/rphlmr/react-router-hono-server/commit/a72d3a77d03163f77aa00cf07232fa5c07d6a430) Thanks [@rphlmr](https://github.com/rphlmr)! - Bump vite-plus from 0.3.1 to 1.4.0, vitest and @vitest/coverage-v8 from 4.1.11 to 5.0.5, and typescript from 6.0.3 to 7.0.2

- [#306](https://github.com/rphlmr/react-router-hono-server/pull/306) [`989c02b`](https://github.com/rphlmr/react-router-hono-server/commit/989c02b1e831b29c48b6bc63bf8df5a9b2c6f455) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump voidzero-dev/setup-vp from 1.21.1 to 1.22.0 in the dependencies group

## 4.1.4

### Patch Changes

- [#285](https://github.com/rphlmr/react-router-hono-server/pull/285) [`df9139f`](https://github.com/rphlmr/react-router-hono-server/commit/df9139fbf89e239aa9c2057f47113dd4354cd213) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @changesets/cli from 3.0.2 to 3.0.3

- [#285](https://github.com/rphlmr/react-router-hono-server/pull/285) [`df9139f`](https://github.com/rphlmr/react-router-hono-server/commit/df9139fbf89e239aa9c2057f47113dd4354cd213) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20260902.1 to 5.20260927.1

- [#285](https://github.com/rphlmr/react-router-hono-server/pull/285) [`df9139f`](https://github.com/rphlmr/react-router-hono-server/commit/df9139fbf89e239aa9c2057f47113dd4354cd213) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @types/node from 22.20.2 to 24.13.3

- [#285](https://github.com/rphlmr/react-router-hono-server/pull/285) [`df9139f`](https://github.com/rphlmr/react-router-hono-server/commit/df9139fbf89e239aa9c2057f47113dd4354cd213) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump hono from 4.13.7 to 4.13.9

- [#284](https://github.com/rphlmr/react-router-hono-server/pull/284) [`19ef080`](https://github.com/rphlmr/react-router-hono-server/commit/19ef0800e47ca2d5174f5a2713e40486528ec189) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump voidzero-dev/setup-vp from 1.19.0 to 1.21.1

- [#285](https://github.com/rphlmr/react-router-hono-server/pull/285) [`df9139f`](https://github.com/rphlmr/react-router-hono-server/commit/df9139fbf89e239aa9c2057f47113dd4354cd213) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump ws from 8.21.3 to 8.22.0

## 4.1.3

### Patch Changes

- [#278](https://github.com/rphlmr/react-router-hono-server/pull/278) [`1dfb25f`](https://github.com/rphlmr/react-router-hono-server/commit/1dfb25f5ec00561bf81e4846366c178eafa74637) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20260826.1 to 5.20260902.1 in the dev-dependencies group

- [#282](https://github.com/rphlmr/react-router-hono-server/pull/282) [`ded76d9`](https://github.com/rphlmr/react-router-hono-server/commit/ded76d90273d3498624eb1b0dea15a1846371f0a) Thanks [@rphlmr](https://github.com/rphlmr)! - build: 📦️ update Vite+ toolchain

## 4.1.2

### Patch Changes

- [#273](https://github.com/rphlmr/react-router-hono-server/pull/273) [`b74a78d`](https://github.com/rphlmr/react-router-hono-server/commit/b74a78d4811181ccc4cbdb491a614a6fd9d7c402) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20260819.1 to 5.20260826.1

- [#273](https://github.com/rphlmr/react-router-hono-server/pull/273) [`b74a78d`](https://github.com/rphlmr/react-router-hono-server/commit/b74a78d4811181ccc4cbdb491a614a6fd9d7c402) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @types/bun from 1.3.14 to 1.4.0

- [#273](https://github.com/rphlmr/react-router-hono-server/pull/273) [`b74a78d`](https://github.com/rphlmr/react-router-hono-server/commit/b74a78d4811181ccc4cbdb491a614a6fd9d7c402) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @types/react-dom from 19.2.4 to 19.2.5

- [#273](https://github.com/rphlmr/react-router-hono-server/pull/273) [`b74a78d`](https://github.com/rphlmr/react-router-hono-server/commit/b74a78d4811181ccc4cbdb491a614a6fd9d7c402) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump hono from 4.13.3 to 4.13.5

- [#271](https://github.com/rphlmr/react-router-hono-server/pull/271) [`dc30add`](https://github.com/rphlmr/react-router-hono-server/commit/dc30add4cd1c8009478dc2d95870887725e1e478) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump vite-plus from 0.2.9 to 0.3.0 in the dependencies group across 1 directory

- [#272](https://github.com/rphlmr/react-router-hono-server/pull/272) [`b82d288`](https://github.com/rphlmr/react-router-hono-server/commit/b82d2887e1244fd0858fc935c043639d3a820952) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump voidzero-dev/setup-vp from 1.17.0 to 1.18.0

## 4.1.1

### Patch Changes

- [#263](https://github.com/rphlmr/react-router-hono-server/pull/263) [`1c7cd5a`](https://github.com/rphlmr/react-router-hono-server/commit/1c7cd5a82b0e0825d024b85ac306ac687f49a970) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @changesets/cli from 3.0.0 to 3.0.1

- [#259](https://github.com/rphlmr/react-router-hono-server/pull/259) [`3c6b3d4`](https://github.com/rphlmr/react-router-hono-server/commit/3c6b3d45436d1686326c0a292206f91af66c291e) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20260817.1 to 5.20260819.1

- [#264](https://github.com/rphlmr/react-router-hono-server/pull/264) [`d54034b`](https://github.com/rphlmr/react-router-hono-server/commit/d54034bff8fa5b9d4eb2e52e03e4d430562d40e3) Thanks [@rphlmr](https://github.com/rphlmr)! - Bump @vitest/coverage-v8 from 4.1.10 to 4.1.11

- [#263](https://github.com/rphlmr/react-router-hono-server/pull/263) [`1c7cd5a`](https://github.com/rphlmr/react-router-hono-server/commit/1c7cd5a82b0e0825d024b85ac306ac687f49a970) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump hono from 4.13.2 to 4.13.3

- [#263](https://github.com/rphlmr/react-router-hono-server/pull/263) [`1c7cd5a`](https://github.com/rphlmr/react-router-hono-server/commit/1c7cd5a82b0e0825d024b85ac306ac687f49a970) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump publint from 0.3.23 to 0.3.24

- [#263](https://github.com/rphlmr/react-router-hono-server/pull/263) [`1c7cd5a`](https://github.com/rphlmr/react-router-hono-server/commit/1c7cd5a82b0e0825d024b85ac306ac687f49a970) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump vitest from 4.1.10 to 4.1.11

## 4.1.0

### Minor Changes

- [#253](https://github.com/rphlmr/react-router-hono-server/pull/253) [`d1c5867`](https://github.com/rphlmr/react-router-hono-server/commit/d1c58677328e53e2cc645ef024e1f9fdf642c3df) Thanks [@rphlmr](https://github.com/rphlmr)! - feat: ✨ support bun 1.4.0

## 4.0.3

### Patch Changes

- [#249](https://github.com/rphlmr/react-router-hono-server/pull/249) [`e53ebd4`](https://github.com/rphlmr/react-router-hono-server/commit/e53ebd404e27030cc300ca3f34107b899fbde9da) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump @cloudflare/workers-types from 5.20260814.1 to 5.20260817.1

## 4.0.2

### Patch Changes

- [#250](https://github.com/rphlmr/react-router-hono-server/pull/250) [`a8901b9`](https://github.com/rphlmr/react-router-hono-server/commit/a8901b9c53e58f3736a5cc4c65da10b3e83a58f4) Thanks [@rphlmr](https://github.com/rphlmr)! - build: 📦️ clean up peer dependencies

## 4.0.1

### Patch Changes

- [#245](https://github.com/rphlmr/react-router-hono-server/pull/245) [`5fde612`](https://github.com/rphlmr/react-router-hono-server/commit/5fde6129a81d8bd5c2b55ea637d2e228c677f7f0) Thanks [@rphlmr](https://github.com/rphlmr)! - ## Summary

  - Support independent React Router `basename` and Vite `base` URL spaces across development and production.
  - Route generated JavaScript and CSS assets according to Vite’s base while preserving document, route-data, and public-directory URL ownership.

  ## What's changed

  ### Vite base routing
  - **Development server:** Propagate Vite’s configured `base` through the plugin environment and scope Hono’s module, dependency, and asset exclusions to the Vite pathname prefix, including absolute and full-URL bases.
  - **Node, Bun, and Deno adapters:** Serve generated assets beneath an absolute pathname base and strip that prefix before resolving files, while preserving user-provided asset rewrite callbacks.
  - **Cloudflare adapter:** Match generated assets under an absolute Vite base and remove the pathname prefix before forwarding requests to the asset binding.
  - **Shared path handling:** Add classification and normalization for root, absolute, full-URL, and relative Vite bases. Full-URL and relative bases remain externally/Vite-owned rather than creating a fixed server-side mount.
  - **Documentation and release metadata:** Document independent `basename`/`base` configuration, runtime-specific asset ownership, and the patch release covering the fix.

  ## Compatibility
  - React Router’s `basename` continues to control documents, route data, and the handler independently from Vite-generated URLs.
  - Root-relative behavior remains unchanged; relative bases (`""` and `"./"`) preserve Vite-emitted URLs, and public-directory files remain served from the origin root.
  - AWS production continues to leave generated assets externally owned.

  ## Test coverage
  - Added unit coverage for Vite base classification, generated-asset route mapping, prefix stripping, and composition with adapter rewrite callbacks.
  - Added integration coverage across development, Node/Bun/Deno production, Cloudflare asset bindings, AWS production, nested and root document basenames, full-URL bases, and relative bases.
  - Updated development-plugin tests and fixture preparation to exercise Vite base configuration and generated CSS/asset URLs.

## 4.0.0

### Major Changes

- [#241](https://github.com/rphlmr/react-router-hono-server/pull/241) [`ea4fbe9`](https://github.com/rphlmr/react-router-hono-server/commit/ea4fbe96f0e77c8dcede4a7a940eb5ac25f8defc) Thanks [@rphlmr](https://github.com/rphlmr)! - ## React Router Hono Server v4

  Version 4 aligns the package with React Router 8.3 and defines an explicit compatibility contract across Node.js, Bun, Deno, Cloudflare Workers, and AWS Lambda.

  ### Breaking changes
  - Require Node.js 24.19+, React 19.2, React Router 8.3+, Vite 8, and Hono 4. Bun 1.3+, Deno 2, and the current Cloudflare Vite/Wrangler 4 toolchain are required for their respective runtimes.
  - `@hono/node-server` 2 is now installed as an implementation dependency. Remove it from application dependencies unless application code imports it directly.
  - Remove React 18, React Router 7, the `force_react_19` compatibility flag, and the legacy Cloudflare proxy integration.
  - Use React Router’s dependency-selected server entries: `@react-router/node` for Node.js and AWS, and the Web Streams entry for Bun, Deno, and Cloudflare unless a custom server entry is provided.
  - Return a `RouterContextProvider` from `getLoadContext`; React Router middleware is now unconditional.
  - Await `createHonoServer()` in server entries and import the adapter matching the selected runtime.
  - Replace legacy Cloudflare Vite/Miniflare configuration with `@cloudflare/vite-plugin`, Workerd development, an `ASSETS` binding, and the `nodejs_compat` flag. Plugin order is significant.
  - Remove `@hono/node-ws`. Node WebSockets now use the implementation integrated with `@hono/node-server` 2.

  ### Added
  - Support Hono WebSockets in development and production across Node.js, Bun, Deno, and Cloudflare Workers.
  - Use runtime-native WebSocket implementations in production, with the `@hono/node-server` bridge for Node.js and Vite development on Bun and Deno.
  - Expose Node’s underlying `ws.WebSocketServer` as `wss` in the WebSocket `configure` callback.
  - Support React Router 8.3’s `unstable_enableNodeReadableStream` and `unstable_optimizeDeps` options through `react-router.config.ts`.
  - Support SSR, SPA output, prerendering, static assets, and runtime SSR fallback across the supported adapters.
  - Add runtime-specific integration coverage and reusable fixtures for Node.js, Bun, Deno, Cloudflare Workers, and AWS Lambda.

  ### Fixed
  - Chrome DevTools workspace-discovery requests are no longer forwarded to React Router’s catch-all route during development. Applications can opt in by adding `public/.well-known/appspecific/com.chrome.devtools.json`.
  - Vite HMR and application WebSocket upgrades now coexist on the same Node.js development server.

  ### Migration

  See [`MIGRATION.md`](../MIGRATION.md) for the complete 3.x to 4.0 migration checklist, including dependency updates, server-entry changes, React Router context migration, Cloudflare configuration, WebSocket setup, and clean-install verification.

### Patch Changes

- [#244](https://github.com/rphlmr/react-router-hono-server/pull/244) [`afd1e4b`](https://github.com/rphlmr/react-router-hono-server/commit/afd1e4b7c2113d6bfef26ed1f530bda930808ffa) Thanks [@rphlmr](https://github.com/rphlmr)! - ci: 🎡 use system Chrome in CI

## 3.0.0

### Major Changes

- [#235](https://github.com/rphlmr/react-router-hono-server/pull/235) [`d24ade3`](https://github.com/rphlmr/react-router-hono-server/commit/d24ade37825b5a76ab14e5fb9f422450f8f57abd) Thanks [@rphlmr](https://github.com/rphlmr)! - feat: ✨ Bump to React Router v8

### Patch Changes

- [#235](https://github.com/rphlmr/react-router-hono-server/pull/235) [`d24ade3`](https://github.com/rphlmr/react-router-hono-server/commit/d24ade37825b5a76ab14e5fb9f422450f8f57abd) Thanks [@rphlmr](https://github.com/rphlmr)! - feat: ✨ Update Vite configuration and package paths for React Router v8 support

## 3.0.0-next.0

### Major Changes

- [#235](https://github.com/rphlmr/react-router-hono-server/pull/235) [`d24ade3`](https://github.com/rphlmr/react-router-hono-server/commit/d24ade37825b5a76ab14e5fb9f422450f8f57abd) Thanks [@rphlmr](https://github.com/rphlmr)! - feat: ✨ Bump to React Router v8

### Patch Changes

- [#235](https://github.com/rphlmr/react-router-hono-server/pull/235) [`d24ade3`](https://github.com/rphlmr/react-router-hono-server/commit/d24ade37825b5a76ab14e5fb9f422450f8f57abd) Thanks [@rphlmr](https://github.com/rphlmr)! - feat: ✨ Update Vite configuration and package paths for React Router v8 support

## 2.26.0

### Minor Changes

- 15f28de: feat: add Deno support

## 2.25.3

### Patch Changes

- 6cbb781: update hono node server

## 2.25.2

### Patch Changes

- 494127c: fix: 🔨 hono cve

## 2.25.1

### Patch Changes

- c8acef5: update hono

## 2.25.0

### Minor Changes

- 8a64698: ✨ feat: Added optional production graceful shutdown for bun adapter.

## 2.24.1

### Patch Changes

- f207d80: chore: 🔨 Update hono and related dependencies. Make hono a peer dep

## 2.24.0

### Minor Changes

- f1f2e3d: chore: 🔨 Update hono dependencies

### Patch Changes

- 1defe62: Add compatibility with environment API being promoted to v8 instead of unstable in React Router

## 2.23.0

### Minor Changes

- 0ccf170: chore: bump hono to v4.11.4 ([#173](https://github.com/rphlmr/react-router-hono-server/issues/173))

## 2.22.0

### Minor Changes

- 179e2ea: Upgrade to latest hono

## 2.21.0

### Minor Changes

- ee2abf2: Add support for React Router 7.8.0 unstable middleware changes

## 2.20.0

### Minor Changes

- 23eac74: make modules imported by the server entry a chunk

## 2.19.0

### Minor Changes

- 9703630: Prevent build import conflicts by splitting imports into chunks
- 9703630: Rollback single file server output (revert to 2.16.0 behavior)

## 2.18.0

### Minor Changes

- dacbc3a: Make Bun use the same entry.server as Node

### Patch Changes

- dacbc3a: Fix wrong peer deps

## 2.17.0

### Minor Changes

- 482a557: Upgrade hono dependencies
- 8eae0a7: ## Node and Bun
  - Lock Hono Node Server version to temporarily fix defer issue.
    - Bundle `@hono/node-server` and `@hono/vite-dev-server` to make sure the correct version is used. This will be reverted once the issue is resolved in Hono.
  - Improve performance by awaiting the import of React Router build before starting the server. (instead of awaiting it in the first request)
    - If your server bundle is large, import can take a while, so this change will improve the first request performance since it will be done before the server starts listening.

### Patch Changes

- 1a21a8b: remove obsolete build target options from reactRouterHonoServer
- 9bf869b: Statically import RR build

## 2.17.0-next.2

### Patch Changes

- 1a21a8b: remove obsolete build target options from reactRouterHonoServer

## 2.17.0-next.1

### Patch Changes

- 9bf869b: Statically import RR build

## 2.17.0-next.0

### Minor Changes

- 8eae0a7: ## Node and Bun
  - Lock Hono Node Server version to temporarily fix defer issue.
    - Bundle `@hono/node-server` and `@hono/vite-dev-server` to make sure the correct version is used. This will be reverted once the issue is resolved in Hono.
  - Improve performance by awaiting the import of React Router build before starting the server. (instead of awaiting it in the first request)
    - If your server bundle is large, import can take a while, so this change will improve the first request performance since it will be done before the server starts listening.
