import express from "express";

import * as Repos from "../repositories";

export async function PhotoList(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const filters = Repos.ResourceFilter.parse(request.query);
  const photos = await Repos.PhotoRepository.list(filters);

  return response.send(photos);
}
