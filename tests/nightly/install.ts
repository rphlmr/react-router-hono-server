import { execFileSync } from "node:child_process";

import manifest from "../../package.json" with { type: "json" };

// Keep Vite+ and its catalog together. TypeScript and Node types are upgraded manually.
const devTools = Object.entries(manifest.devDependencies)
  .filter(
    ([name, version]) =>
      !version.startsWith("catalog:") && name !== "typescript" && name !== "@types/node",
  )
  .map(([name]) => name);

execFileSync("vp", ["update", "--latest", ...Object.keys(manifest.dependencies), ...devTools], {
  stdio: "inherit",
});
