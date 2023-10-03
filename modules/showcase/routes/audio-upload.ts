import * as bg from "@bgord/node";
import express from "express";

import * as Publishing from "../../publishing";

import * as VO from "../value-objects";
import * as Services from "../services";
import * as Aggregates from "../aggregates";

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

  const audioFile = new Services.AudioFile(resourceId, file);
  await audioFile.process();

  await Aggregates.Audio.upload({
    title,
    date,
    resourceId,
    path: audioFile.upload.handle.getPath() as bg.Schema.PathType,
    name: audioFile.upload.handle.getFilename(),
    sizeInBytes: audioFile.upload.size.toBytes(),
  });

  return response.status(200).send();
}
