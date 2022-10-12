import * as bg from "@bgord/node";
import express from "express";

import * as Aggregates from "../aggregates";
import * as VO from "../value-objects";

export async function MusicUpload(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const file = bg.Schema.UploadedFile.parse(request.body?.file);
  const title = VO.MusicTitle.parse(request.body.title);
  const date = VO.MusicDate.parse(request.body.date);

  await Aggregates.Music.upload({ file, title, date });

  return response.status(200).send();
}
