import * as bg from "@bgord/node";
import express from "express";

import * as Events from "../events";
import * as Repos from "../repositories";
import * as VO from "../value-objects";

export async function PhotoUpload(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const photo = bg.Schema.UploadedFile.parse(request.body?.file);

  const id = bg.UUID.generate();

  await Repos.EventRepository.save(
    Events.PhotoUploadedEvent.parse({
      stream: `photo-${id}`,
      name: Events.PHOTO_UPLOADED_EVENT,
      version: 1,
      payload: {
        id,
        name: photo.originalFilename,
        path: photo.path,
        createdAt: Date.now(),
      },
    })
  );

  return response.status(200).send();
}
