import * as bg from "@bgord/node";
import express from "express";

import * as Repos from "../repositories";
import * as VO from "../value-objects";

export async function HistoryList(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const pagination = bg.Pagination.parse(request.query, 15);

  const correlationId = VO.HistoryCorrelationId.parse(
    request.params.correlationId
  );
  const history = await Repos.HistoryRepository.pagedList(
    { correlationId },
    pagination
  );

  return response.status(200).send(history);
}
