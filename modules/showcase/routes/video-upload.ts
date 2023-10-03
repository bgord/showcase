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

  const metadata = videoFile.getMetadata();
  await Aggregates.Video.upload({ title, date, resourceId, ...metadata });

  return response.status(200).send();
}
