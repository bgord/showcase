import express from "express";

import * as Aggregates from "../aggregates";
import * as VO from "../value-objects";

export async function AudioEdit(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const id = VO.AudioId.parse(request.params.id);
  const title = VO.AudioTitle.parse(request.body.title);
  const date = VO.AudioDate.parse(request.body.date);

  const audio = await new Aggregates.Audio(id).build();
  await audio.edit({ title, date });

  return response.status(200).send();
}
