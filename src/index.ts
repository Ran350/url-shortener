import { Hono } from "hono";

// 英数字、-、_、日本語（漢字・ひらがな・カタカナ）を 50 文字まで。
// URL の %E6... のような表記は、デコードした後の文字で判定する
const KEY_PATTERN =
  /^[0-9A-Za-z_\-ー\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]{1,50}$/u;

const app = new Hono<{ Bindings: Env }>();

// 登録は KV に直接書き込む（README 参照）。公開するのはリダイレクトだけ
app.get("/:key", async (c) => {
  const key = c.req.param("key").normalize("NFC");
  if (!KEY_PATTERN.test(key)) {
    return c.notFound();
  }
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
