import express from "express";
import * as bg from "@bgord/node";

import * as Publishing from "../../modules/publishing";

import * as infra from "../../infra";

export class ErrorHandler {
  /* eslint-disable max-params */
  static handle: express.ErrorRequestHandler = async (
    error,
    request,
    response,
    next
  ) => {
    /* eslint-disable no-console */
    console.error(error);

    if (error instanceof bg.Errors.InvalidCredentialsError) {
      return response.redirect("/login");
    }

    if (error instanceof bg.Errors.AccessDeniedError) {
      return response.redirect("/");
    }

    if (error instanceof Publishing.Policies.ResourceShouldExistError) {
      infra.logger.error({
        message: "Publishing:Resource doesn't exist",
        operation: Publishing.Policies.ResourceShouldExist.message,
        correlationId: request.requestId,
      });

      return response.status(404).send({
        message: Publishing.Policies.ResourceShouldExist.message,
        _known: true,
      });
    }

    if (error instanceof Publishing.Policies.ResourceShouldBeDraftError) {
      infra.logger.error({
        message: "Publishing:Resource is not a draft",
        operation: Publishing.Policies.ResourceShouldBeDraft.message,
        correlationId: request.requestId,
      });

      return response.status(400).send({
        message: Publishing.Policies.ResourceShouldBeDraft.message,
        _known: true,
      });
    }

    if (error instanceof Publishing.Policies.ResourceShouldBePublishedError) {
      infra.logger.error({
        message: "Publishing:Resource is not published",
        operation: Publishing.Policies.ResourceShouldBePublished.message,
        correlationId: request.requestId,
      });

      return response.status(400).send({
        message: Publishing.Policies.ResourceShouldBePublished.message,
        _known: true,
      });
    }

    return next(error);
  };
}
