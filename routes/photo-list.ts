import * as bg from "@bgord/node";
import express from "express";

import * as Repos from "../repositories";

export async function PhotoList(
  _request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const photos = await Repos.PhotoRepository.list();

  return response.send(photos);
}
