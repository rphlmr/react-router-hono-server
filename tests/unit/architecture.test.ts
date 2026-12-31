import { createFixture } from "bretelles/testing";
import { expect, test } from "vite-plus/test";

import project from "../../bretelles.config";

test("adapters can share helpers but cannot depend on each other or load Node in a Worker", () => {
  const worker = "src/adapters/cloudflare.ts";
  using fixture = createFixture({
    dependencies: ["@hono/node-server"],
    files: {
      "src/helpers.ts": "export {};",
      "src/adapters/node.ts": "export type Options = {};",
      [worker]: [
        'import "../helpers";',
        'import type { AddressInfo } from "node:net";',
        'import type { Options } from "./node";',
        'import "@hono/node-server/serve-static";',
        'await import("node:net");',
      ].join("\n"),
    },
  });

  const { issues } = project.inspect({ root: fixture.root });
  expect(issues).toMatchObject([
    { file: worker, line: 3, ruleId: "server/independent-adapters" },
    { file: worker, line: 4, ruleId: "server/cloudflare-runtime" },
    { file: worker, line: 5, ruleId: "server/cloudflare-runtime" },
  ]);
});
