import * as bg from "@bgord/node";
import express from "express";
import path from "path";

import * as Events from "../events";
import * as Repos from "../repositories";
import * as VO from "../value-objects";

export async function PhotoUpload(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const photo = bg.Schema.UploadedFile.parse(request.body?.file);
  const title = VO.PhotoTitle.parse(request.body.title);

  const id = bg.UUID.generate();

  await Repos.EventRepository.save(
    Events.PhotoUploadedEvent.parse({
      stream: `photo-${id}`,
      name: Events.PHOTO_UPLOADED_EVENT,
      version: 1,
      payload: {
        id,
        title,
        name: photo.originalFilename,
        path: path.parse(photo.path).base,
        createdAt: Date.now(),
      },
    })
  );

  return response.status(200).send();
}
