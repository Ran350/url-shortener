import { MiddlewareHandler } from "hono";
import { basicAuth } from "hono/basic-auth";

const basicAuthMiddleware: MiddlewareHandler = async (c, next) => {
  const { USERNAME, PASSWORD } = c.env;
  // 未設定や空のままだと、空の ID・パスワードで認証が通ってしまう
  if (!USERNAME || !PASSWORD) {
    console.error("USERNAME and PASSWORD must be set");
    return c.text("Service Unavailable", 503);
  }
  const auth = basicAuth({ username: USERNAME, password: PASSWORD });
  return auth(c, next);
};

export { basicAuthMiddleware };
