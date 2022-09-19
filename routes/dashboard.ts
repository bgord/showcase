import express from "express";
import * as bg from "@bgord/node";

export async function Dashboard(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  return response.send("protected dashboard");
}
