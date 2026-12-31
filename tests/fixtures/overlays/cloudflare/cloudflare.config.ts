import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "react-router-hono-server-integration",
    compatibilityDate: "2026-08-11",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./app/server.ts",
    env: { ASSETS: bindings.assets() },
  },
});
