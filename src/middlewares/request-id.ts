import { REQUEST_ID_HEADER } from "@/config/constants";
import type { Middleware } from "./chain";

export const requestId: Middleware = async (req, next) => {
  const id = req.headers.get(REQUEST_ID_HEADER) ?? crypto.randomUUID();
  req.headers.set(REQUEST_ID_HEADER, id);
  const res = await next();
  res.headers.set(REQUEST_ID_HEADER, id);
  return res;
};
