import * as bg from "@bgord/node";
import express from "express";

import * as Publishing from "../modules/publishing";

import * as Aggregates from "../aggregates";
import * as VO from "../value-objects";

import { AudioFile } from "../modules/showcase/services/audio-file";

export async function AudioUpload(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const file = bg.Schema.UploadedFile.parse(request.body?.file);

  const title = VO.AudioTitle.parse(request.body.title);
  const date = VO.AudioDate.parse(request.body.date);

  const resourceId = await Publishing.Aggregates.Resource.create(
    Publishing.VO.ResourceKindEnum.audio
  );

  const audioFile = new AudioFile(resourceId, file);
  await audioFile.move();

  await Aggregates.Audio.upload({ title, date, resourceId, ...audioFile });

  return response.status(200).send();
}
