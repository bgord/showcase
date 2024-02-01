import express from "express";

export async function Login(
  _request: express.Request,
  response: express.Response,
  _next: express.NextFunction,
): Promise<void> {
  if (response.locals.user) return response.redirect("/");

  return response.render("login");
}
