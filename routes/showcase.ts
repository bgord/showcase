import express from "express";

import * as VO from "../value-objects";
import * as Repos from "../repositories";

export async function Showcase(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const photos = await Repos.PhotoRepository.showcase();

  const vars = {
    photos,
    PHOTO_SHOWCASE_WIDTH: VO.PHOTO_SHOWCASE_WIDTH,
    isAuthenticated: request.isAuthenticated(),
  };

  return response.render("showcase", vars);
}
