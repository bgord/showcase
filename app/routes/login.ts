import express from "express";

export async function Login(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
): Promise<void> {
  if (request.isAuthenticated()) return response.redirect("/");

  return response.render("login");
}
