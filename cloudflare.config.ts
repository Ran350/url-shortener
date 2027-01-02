import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "url-shortener",
    compatibilityDate: "2026-12-17",
    entrypoint,
    domains: ["url.ran350.dev"],
    workersDev: false,
    previewUrls: false,
    env: {
      KV: bindings.kv({ id: "1b6f80c5001843c8bfec7d81fff53783" }),
    },
  },
});
