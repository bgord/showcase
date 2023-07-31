import express from "express";

import * as Aggregates from "../aggregates";
import * as VO from "../value-objects";

export async function VideoEdit(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const id = VO.VideoId.parse(request.params.id);
  const title = VO.VideoTitle.parse(request.body.title);
  const date = VO.VideoDate.parse(request.body.date);

  const video = await new Aggregates.Video(id).build();
  await video.edit({ title, date });

  return response.status(200).send();
}
