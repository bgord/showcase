import express from "express";
import * as bg from "@bgord/node";

import * as Publishing from "../../modules/publishing";
import * as Showcase from "../../modules/showcase";

import * as infra from "../../infra";

export class ErrorHandler {
  static handle: express.ErrorRequestHandler = async (
    error,
    request,
    response,
    next,
  ) => {
    if (error instanceof bg.Errors.InvalidCredentialsError) {
      return response.redirect("/login");
    }

    if (error instanceof bg.Errors.AccessDeniedError) {
      return response.redirect("/");
    }

    if (error instanceof bg.Errors.TooManyRequestsError) {
      infra.logger.error({
        message: "Too many requests",
        operation: "too_many_requests",
        correlationId: request.requestId,
        metadata: { remainingMs: error.remainingMs },
      });

      response
        .status(429)
        .send({ message: "app.too_many_requests", _known: true });
      return;
    }

    if (error instanceof Publishing.Policies.ResourceShouldExistError) {
      infra.logger.error({
        message: "Publishing:Resource doesn't exist",
        operation: Publishing.Policies.ResourceShouldExist.message,
        correlationId: request.requestId,
      });

      response.status(404).send({
        message: Publishing.Policies.ResourceShouldExist.message,
        _known: true,
      });
      return;
    }

    if (error instanceof Publishing.Policies.ResourceShouldBeDraftError) {
      infra.logger.error({
        message: "Publishing:Resource is not a draft",
        operation: Publishing.Policies.ResourceShouldBeDraft.message,
        correlationId: request.requestId,
      });

      response.status(400).send({
        message: Publishing.Policies.ResourceShouldBeDraft.message,
        _known: true,
      });
      return;
    }

    if (error instanceof Publishing.Policies.ResourceShouldBePublishedError) {
      infra.logger.error({
        message: "Publishing:Resource is not published",
        operation: Publishing.Policies.ResourceShouldBePublished.message,
        correlationId: request.requestId,
      });

      response.status(400).send({
        message: Publishing.Policies.ResourceShouldBePublished.message,
        _known: true,
      });
      return;
    }

    if (
      error instanceof Publishing.Policies.PublicationShouldBeForFutureError
    ) {
      infra.logger.error({
        message: "Publishing:Resource publication not in the future",
        operation: Publishing.Policies.PublicationShouldBeForFuture.message,
        correlationId: request.requestId,
      });

      response.status(400).send({
        message: Publishing.Policies.PublicationShouldBeForFuture.message,
        _known: true,
      });
      return;
    }

    if (
      error instanceof Publishing.Policies.ResourceShouldNotBePublishedError
    ) {
      infra.logger.error({
        message: "Publishing:Resource is already published",
        operation: Publishing.Policies.ResourceShouldNotBePublished.message,
        correlationId: request.requestId,
      });

      response.status(400).send({
        message: Publishing.Policies.ResourceShouldNotBePublished.message,
        _known: true,
      });
      return;
    }

    if (error instanceof Showcase.Policies.PhotoEditError) {
      infra.logger.error({
        message: "Showcase:Photo edit error",
        operation: Showcase.Policies.PhotoEdit.message,
        correlationId: request.requestId,
      });

      response.status(400).send({
        message: Showcase.Policies.PhotoEdit.message,
        _known: true,
      });
      return;
    }

    if (error instanceof Showcase.Policies.PhotoResolutionError) {
      infra.logger.error({
        message: "Showcase:Photo invalid resolution",
        operation: Showcase.Policies.PhotoResolution.message,
        correlationId: request.requestId,
      });

      response.status(400).send({
        message: Showcase.Policies.PhotoResolution.message,
        _known: true,
      });
      return;
    }

    if (error instanceof Showcase.Policies.AudioEditError) {
      infra.logger.error({
        message: "Showcase:Audio edit error",
        operation: Showcase.Policies.AudioEdit.message,
        correlationId: request.requestId,
      });

      response.status(400).send({
        message: Showcase.Policies.AudioEdit.message,
        _known: true,
      });
      return;
    }

    if (error instanceof Showcase.Policies.VideoEditError) {
      infra.logger.error({
        message: "Showcase:Video edit error",
        operation: Showcase.Policies.VideoEdit.message,
        correlationId: request.requestId,
      });

      response.status(400).send({
        message: Showcase.Policies.VideoEdit.message,
        _known: true,
      });
      return;
    }

    infra.logger.error({
      message: "Unknown error",
      operation: "unknown_error",
      correlationId: request.requestId,
      metadata: infra.logger.formatError(error),
    });

    return next(error);
  };
}
