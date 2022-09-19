import express from "express";
import * as bg from "@bgord/node";

export async function Login(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
): Promise<void> {
  if (request.isAuthenticated()) return response.redirect("/");

  const vars = bg.CsrfShield.extract(request);

  return response.render("login", vars);
}
