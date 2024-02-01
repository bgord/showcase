import express from "express";

import * as infra from "../../infra";

export async function Login(
  _request: express.Request,
  response: express.Response,
  _next: express.NextFunction
): Promise<void> {
  if (response.locals.user) return response.redirect("/");

  const vars = { HCAPTCHA_SITE_KEY: infra.Env.HCAPTCHA_SITE_KEY };

  return response.render("login", vars);
}
