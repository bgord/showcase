import express from "express";

import * as Repos from "../repositories";

export async function AudioList(
  _request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const audios = await Repos.AudioRepository.list();

  return response.send(audios);
}
