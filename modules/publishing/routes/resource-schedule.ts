import express from "express";

import * as Publishing from "../";

export async function ResourceSchedule(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const id = Publishing.VO.ResourceId.parse(request.params.id);

  const scheduledFor = Publishing.VO.ResourceScheduledFor.parse(
    Number(request.body.scheduledFor)
  );

  const resource = await new Publishing.Aggregates.Resource(id).build();
  await resource.schedule(scheduledFor);

  return response.status(200).send();
}
