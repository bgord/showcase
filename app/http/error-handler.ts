import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type hono from "hono";
import * as Newsletter from "+newsletter";
import * as Showcase from "+showcase";

type Dependencies = { Logger: bg.LoggerPort };

const messages = new bg.ErrorClassifierMessageMapStrategy({
  [bg.Preferences.CommandHandlers.HandleSetUserLanguageCommandError.Missing]: {
    message: "unsupported.language",
    status: 400,
  },
  [tools.RevisionError.Mismatch]: { message: "revision.mismatch", status: 412 },
});

const http = new bg.ErrorClassifierHttpExceptionHonoStrategy([bg.HttpExceptionErrors]);

const validation = new bg.ErrorClassifierValidationStrategy([
  bg.HashValueError,
  bg.History.VO.HistorySubjectError,
  bg.UUIDError,
  tools.LanguageError,
  tools.TimestampValueError,
  tools.EmailError,
  tools.ObjectKeyError,
  tools.DayIsoIdError,
  Showcase.VO.TitleError,
  Showcase.VO.LocationError,
]);

const invariants = new bg.ErrorClassifierInvariantStrategy([
  bg.Preferences.Invariants,
  Newsletter.Invariants,
  Showcase.Invariants,
]);

export class ErrorHandler {
  static handle: (deps: Dependencies) => hono.ErrorHandler = (deps) =>
    new bg.ErrorHonoHandler(
      [
        messages,
        http,
        new bg.ErrorClassifierWithLoggerStrategy({ operation: "validation" }, { inner: validation, ...deps }),
        new bg.ErrorClassifierWithLoggerStrategy(
          { operation: "domain_error" },
          { inner: invariants, ...deps },
        ),
      ],
      deps,
    ).handle();
}
