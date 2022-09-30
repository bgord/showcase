import express from "express";

import * as Aggregates from "../aggregates";
import * as VO from "../value-objects";

export async function PhotoUnspotlight(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const id = VO.PhotoId.parse(request.params.id);

  const photo = await new Aggregates.Photo(id).build();
  await photo.unspotlight();

  return response.status(200).send();
}
