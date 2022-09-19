import express from "express";
import * as bg from "@bgord/node";

export class ErrorHandler {
  /* eslint-disable max-params */
  static handle: express.ErrorRequestHandler = async (
    error,
    _request,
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

    return next(error);
  };
}
