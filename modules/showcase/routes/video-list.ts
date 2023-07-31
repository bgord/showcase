import express from "express";

import * as Repos from "../repositories";

export async function VideoList(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const filters = Repos.ResourceFilter.parse(request.query);
  const videos = await Repos.VideoRepository.list(filters);

  return response.send(videos);
}
