import * as bg from "@bgord/node";
import express from "express";
import path from "path";

import * as Aggregates from "../aggregates";
import * as VO from "../value-objects";

export async function PhotoUpload(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const file = bg.Schema.UploadedFile.parse(request.body?.file);
  const title = VO.PhotoTitle.parse(request.body.title);

  await Aggregates.Photo.upload({ file, title });

  return response.status(200).send();
}
