import { Hono } from "hono";

import type { Bindings } from "./bindings";

const app = new Hono<{ Bindings: Bindings }>();

// 登録は KV に直接書き込む（README 参照）。公開するのはリダイレクトだけ
app.get("/:key{[0-9A-Za-z_-]+}", async (c) => {
  const key = c.req.param("key");
  const url = await c.env.KV.get(key);
  if (url === null) {
    return c.notFound();
  }
  if (!/^https?:\/\//i.test(url)) {
    console.error(`Invalid URL is registered for key: ${key}`);
    return c.notFound();
  }
  return c.redirect(url);
});

export default app;
