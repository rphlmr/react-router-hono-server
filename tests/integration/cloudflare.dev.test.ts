import { afterAll, beforeAll, expect, test } from "vite-plus/test";

import { DevServerFixture, type FixtureApp } from "../helpers/fixture";
import { registerDevServerTests } from "./contract/dev-server";

let app: FixtureApp;

beforeAll(async () => {
  app = await DevServerFixture.start("basic", "cloudflare");
});

afterAll(async () => {
  await app?.stop();
});

registerDevServerTests(() => app);

test("serves files from the public directory in development", async () => {
  const response = await app.fetch("/fixture.txt");
  expect(response.status).toBe(200);
  expect(await response.text()).toBe("public-fixture\n");
});
