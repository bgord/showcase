import express from "express";
import * as bg from "@bgord/node";

export async function PhotoUpload(
  _request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  return response.status(200).send();
}
