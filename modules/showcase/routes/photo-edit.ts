import express from "express";

import * as Aggregates from "../aggregates";
import * as VO from "../value-objects";

export async function PhotoEdit(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const id = VO.PhotoId.parse(request.params.id);
  const title = VO.PhotoTitle.parse(request.body.title);
  const date = VO.PhotoDate.parse(request.body.date);
  const location = VO.PhotoLocation.parse(request.body.location);

  const photo = await new Aggregates.Photo(id).build();
  await photo.edit({ title, date, location });

  return response.status(200).send();
}
