import express from "express";

import * as Repos from "../repositories";

export async function AudioList(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const filters = Repos.ResourceFilter.parse(request.query);
  const audios = await Repos.AudioRepository.list(filters);

  return response.send(audios);
}
