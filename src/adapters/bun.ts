import type { ServeStaticOptions } from "hono/serve-static";
import type { BlankEnv } from "hono/types";

import { type Env, Hono } from "hono";
import { defineMiddleware } from "hono/handler";
import { logger } from "hono/logger";
import { createRequestHandler } from "react-router";

import type {
  HonoServerOptionsBase,
  WithoutWebsocket,
  WithWebsocket,
} from "../types/hono-server-options-base";

import {
  attachWebSocketToVite,
  bindIncomingRequestSocketInfo,
  createGetLoadContext,
  createWebSocket,
  getBuildMode,
  handleChromeDevToolsWorkspaceRequest,
  importBuild,
} from "../helpers";
import { cache } from "../middleware";
import { isReactRouterBuildRequest } from "../react-router-build-request";
import {
  classifyVitePublicPath,
  composeViteAssetRewriteRequestPath,
  viteGeneratedAssetsRoute,
} from "../vite-public-path";

export { createGetLoadContext };

type CustomBunServer = Bun.Serve.Options<unknown, string>;
type BunServer = CustomBunServer | Bun.Server<unknown>;

interface HonoBunServerOptions<E extends Env = BlankEnv> extends HonoServerOptionsBase<E> {
  /**
   * Customize the bun server
   *
   * {@link https://bun.sh/docs/api/http#start-a-server-bun-serve}
   */
  customBunServer?: Partial<CustomBunServer>;
  /**
   * Callback executed after server has closed and all inflight requests completed,
   * before process exit. Only applicable in production mode.
   *
   * @example
   * ```ts
   * export default createHonoServer({
   *   onGracefulShutdown: async () => {
   *     await db.close();
   *   },
   * });
   * ```
   */
  onGracefulShutdown?: () => Promise<void> | void;
  /**
   * Customize the serve static options
   */
  serveStaticOptions?: {
    /**
     * Customize the public assets (what's in your `public` directory) serve static options.
     *
     */
    publicAssets?: Omit<ServeStaticOptions<E>, "root">;
    /**
     * Customize the client assets (what's in your `build/client/assets` directory - React Router) serve static options.
     *
     */
    clientAssets?: Omit<ServeStaticOptions<E>, "root">;
  };
}

type HonoServerOptionsWithWebSocket<E extends Env = BlankEnv> = HonoBunServerOptions<E> &
  WithWebsocket<E>;

type HonoServerOptionsWithoutWebSocket<E extends Env = BlankEnv> = HonoBunServerOptions<E> &
  WithoutWebsocket<E>;

export type HonoServerOptions<E extends Env = BlankEnv> =
  | HonoServerOptionsWithWebSocket<E>
  | HonoServerOptionsWithoutWebSocket<E>;

/**
 * Return the running Bun server in production and the fetch options for Vite and prerendering.
 *
 * @param HonoServerOptions options {@link HonoServerOptions} - The configuration options for the server
 */
export async function createHonoServer<E extends Env = BlankEnv>(
  options?: HonoServerOptionsWithoutWebSocket<E>,
): Promise<BunServer>;
export async function createHonoServer<E extends Env = BlankEnv>(
  options?: HonoServerOptionsWithWebSocket<E>,
): Promise<BunServer>;
export async function createHonoServer<E extends Env = BlankEnv>(options?: HonoServerOptions<E>) {
  const build = await importBuild();
  const basename = import.meta.env.REACT_ROUTER_HONO_SERVER_BASENAME;
  const mergedOptions: HonoServerOptions<E> = {
    ...options,
    port:
      options?.port || Number(options?.customBunServer?.port) || Number(process.env.PORT) || 3000,
    defaultLogger: options?.defaultLogger ?? true,
  };
  const mode = getBuildMode();
  const PRODUCTION = mode === "production";
  const clientBuildPath = `${import.meta.env.REACT_ROUTER_HONO_SERVER_BUILD_DIRECTORY}/client`;
  const vitePublicPath = classifyVitePublicPath(import.meta.env.REACT_ROUTER_HONO_SERVER_VITE_BASE);

  const app = new Hono<E>(mergedOptions.app);
  const { upgradeWebSocket, injectWebSocket, bunWebSocket } = await createWebSocket({
    app,
    enabled: mergedOptions.useWebSocket ?? false,
  });

  if (!PRODUCTION) {
    app.use(bindIncomingRequestSocketInfo());
  }

  /**
   * Add optional middleware that runs before any built-in middleware, including assets serving.
   */
  await mergedOptions.beforeAll?.(app);

  /**
   * Serve assets files from build/client/assets
   */
  if (!isReactRouterBuildRequest()) {
    const { serveStatic } = await import("@hono/bun");
    const rewriteClientAssetsPath: NonNullable<ServeStaticOptions<E>["rewriteRequestPath"]> =
      composeViteAssetRewriteRequestPath(
        vitePublicPath,
        mergedOptions.serveStaticOptions?.clientAssets?.rewriteRequestPath,
      );
    app.use(
      viteGeneratedAssetsRoute(vitePublicPath, import.meta.env.REACT_ROUTER_HONO_SERVER_ASSETS_DIR),
      cache(60 * 60 * 24 * 365), // 1 year
      serveStatic({
        root: clientBuildPath,
        ...mergedOptions.serveStaticOptions?.clientAssets,
        rewriteRequestPath: rewriteClientAssetsPath,
      }),
    );

    /**
     * Serve public files
     */
    app.use(
      "*",
      cache(60 * 60), // 1 hour
      serveStatic({
        root: PRODUCTION ? clientBuildPath : "./public",
        ...mergedOptions.serveStaticOptions?.publicAssets,
      }),
    );
  }

  /**
   * Add logger middleware
   */
  if (mergedOptions.defaultLogger) {
    app.use("*", logger());
  }

  /**
   * Add optional middleware
   */
  if (mergedOptions.useWebSocket) {
    await mergedOptions.configure(app, { upgradeWebSocket });
  } else {
    await mergedOptions.configure?.(app);
  }

  if (!PRODUCTION) {
    handleChromeDevToolsWorkspaceRequest(app);
  }

  /**
   * Create a React Router Hono app and bind it to the root Hono server using the React Router basename
   */
  const reactRouterApp = new Hono<E>({
    strict: false,
  });

  reactRouterApp.use((c, next) => {
    return defineMiddleware(async (c) => {
      const requestHandler = createRequestHandler(build, mode);
      const loadContext = mergedOptions.getLoadContext?.(c, { build, mode });
      return requestHandler(
        c.req.raw,
        loadContext instanceof Promise ? await loadContext : loadContext,
      );
    })(c, next);
  });

  app.route(`${basename}`, reactRouterApp);

  // Patch https://github.com/remix-run/react-router/issues/12295
  if (basename) {
    app.route(`${basename}.data`, reactRouterApp);
  }

  const serverOptions = {
    ...mergedOptions.customBunServer,
    ...(bunWebSocket && { websocket: bunWebSocket }),
    fetch: app.fetch,
    port: mergedOptions.port,
    development: !PRODUCTION,
  } as CustomBunServer;

  if (PRODUCTION && !isReactRouterBuildRequest()) {
    const server = Bun.serve(serverOptions);
    const { onGracefulShutdown } = mergedOptions;
    if (onGracefulShutdown) {
      let gracefulShutdownInProgress = false;
      const gracefulShutdown = async (signal: string) => {
        if (gracefulShutdownInProgress) return;
        gracefulShutdownInProgress = true;
        try {
          console.log(`\n📡 Received ${signal}, shutting down gracefully...`);
          await server.stop(false);
          console.log("Server stopped, all requests completed");
          console.log("🧹 Running cleanup tasks...");
          await onGracefulShutdown();
          console.log("✅ Cleanup complete!");
          console.log("👋 Graceful shutdown completed");
          process.exit(0);
        } catch (error) {
          console.error("❌ Shutdown failed:", error);
          process.exit(1);
        }
      };
      process.on("SIGTERM", () => void gracefulShutdown("SIGTERM"));
      process.on("SIGINT", () => void gracefulShutdown("SIGINT"));
      console.log("✅ Graceful shutdown enabled. Press Ctrl+C to shutdown gracefully.");
    }

    // Exporting the options here makes Bun start a second listener on the same port.
    return server;
  }

  if (mergedOptions.useWebSocket) {
    const websocketAttached = attachWebSocketToVite(injectWebSocket);
    if (websocketAttached) {
      console.log("🚧 Running in development mode");
    }
  }

  return serverOptions;
}
