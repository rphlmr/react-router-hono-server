const adapters = {
  node: "node",
  bun: "bun",
  cloudflare: "cloudflare",
  aws: "aws-lambda",
} as const;

export type Runtime = keyof typeof adapters;

export function getAdapterEntryPoint(runtime: string) {
  if (!Object.hasOwn(adapters, runtime)) {
    throw new Error(
      `Unsupported runtime "${runtime}". Choose one of ${Object.keys(adapters).join(", ")}.`,
    );
  }
  return adapters[runtime as Runtime];
}
