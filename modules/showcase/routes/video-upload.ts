import * as bg from "@bgord/node";
import express from "express";

import * as Publishing from "../../publishing";

import * as VO from "../value-objects";
import * as Services from "../services";
import * as Aggregates from "../aggregates";

export async function VideoUpload(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const file = bg.Schema.UploadedFile.parse(request.body?.file);

  const title = VO.VideoTitle.parse(request.body.title);
  const date = VO.VideoDate.parse(request.body.date);

  const resourceId = await Publishing.Aggregates.Resource.create(
    Publishing.VO.ResourceKindEnum.video
  );

  const videoFile = new Services.VideoFile(resourceId, file);
  await videoFile.process();

  await Aggregates.Video.upload({
    title,
    date,
    resourceId,
    path: videoFile.upload.handle.getPath() as bg.Schema.PathType,
    name: videoFile.upload.handle.getFilename(),
    sizeInBytes: videoFile.upload.size.toBytes(),
  });

  return response.status(200).send();
}
