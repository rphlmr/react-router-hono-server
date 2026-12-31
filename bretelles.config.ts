import { defineProject, defineRules, files, imports } from "bretelles";
import { maxParameters } from "bretelles/signatures";

const adapters = files({ under: "src/adapters" });

export default defineProject({
  layout: {
    rootWorkspace: "package",
    production: ["src"],
    publicEntries: (file) => /^src\/(adapters\/[^/]+|dev|http|middleware)\.ts$/.test(file),
    ownership: [{ under: "src", by: "folder", stopAt: ["adapters"] }],
    composition: [],
  },
  conventions: {
    allowReexports: [
      { entry: adapters, from: "src/helpers.ts", members: ["createGetLoadContext"] },
    ],
    reviewDynamicImports: [
      {
        file: "src/dev.ts",
        kind: "import",
        reason:
          "Vite preview loads the consumer's server build from its configured output directory.",
      },
    ],
  },
  rules: [
    maxParameters({
      max: 2,
      reviewInterface: (name, kind) => name === "AWSLambdaHandler" && kind === "call",
    }),
    defineRules("forbid-import", {
      "server/independent-adapters": {
        target: imports({ to: adapters }),
        message: "Adapters are entry points. Move shared behavior into a runtime-neutral module.",
      },
      "server/cloudflare-runtime": {
        target: imports({
          from: "src/adapters/cloudflare.ts",
          phase: "runtime",
          anyOf: [
            { builtin: true },
            { packages: ["@hono/node-server", "@hono/bun", "@hono/aws-lambda", "ws"] },
          ],
        }),
        message: "Use workerd APIs and @hono/cloudflare-workers in the Worker adapter.",
      },
    }),
  ],
});
