import express from "express";

import * as Publishing from "../";

export async function ResourceDelete(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const id = Publishing.VO.ResourceId.parse(request.params.id);

  const resource = await new Publishing.Aggregates.Resource(id).build();
  await resource.delete();

  return response.status(200).send();
}
