import * as bg from "@bgord/node";
import express from "express";

import * as Publishing from "../../publishing";

import * as Services from "../services";
import * as Aggregates from "../aggregates";
import * as VO from "../value-objects";

export async function PhotoUpload(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const file = bg.Schema.UploadedFile.parse(request.body?.file);

  const title = VO.PhotoTitle.parse(request.body.title);
  const date = VO.PhotoDate.parse(request.body.date);
  const location = VO.PhotoLocation.parse(request.body.location);

  const resourceId = await Publishing.Aggregates.Resource.create(
    Publishing.VO.ResourceKindEnum.photo
  );

  const photoFile = new Services.PhotoFile(resourceId, file);
  await photoFile.prepare();
  await photoFile.createThumbnail();

  const metadata = await photoFile.getMetadata();

  await Aggregates.Photo.upload({
    resourceId,
    title,
    date,
    location,
    ...metadata,
  });

  return response.status(200).send();
}
