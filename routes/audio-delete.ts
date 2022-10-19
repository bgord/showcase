import express from "express";

import * as Aggregates from "../aggregates";
import * as VO from "../value-objects";

export async function AudioDelete(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const id = VO.AudioId.parse(request.params.id);

  const audio = await new Aggregates.Audio(id).build();
  await audio.delete();

  return response.status(200).send();
}
