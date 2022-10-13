import express from "express";

import * as Repos from "../repositories";

export async function MusicList(
  _request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const musics = await Repos.MusicRepository.list();

  return response.send(musics);
}
