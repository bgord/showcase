import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type hono from "hono";
import * as Newsletter from "+newsletter";
import * as Showcase from "+showcase";

type Dependencies = { Logger: bg.LoggerPort };

const messages = new bg.ErrorClassifierMessageMapStrategy({
  [bg.Preferences.CommandHandlers.HandleSetUserLanguageCommandError.Missing]: {
    // Stryker disable next-line StringLiteral: no HTTP test covers the preferences endpoint
    message: "unsupported.language",
    status: 400,
  },
  [tools.RevisionError.Mismatch]: { message: "revision.mismatch", status: 412 },
  [tools.RevisionError.Missing]: { message: "revision.missing", status: 428 },
});

const http = new bg.ErrorClassifierHttpExceptionHonoStrategy([bg.HttpExceptionErrors]);

const validation = new bg.ErrorClassifierValidationStrategy([
  Showcase.VO.LocationError,
  Showcase.VO.TitleError,
  bg.HashValueError,
  bg.History.VO.HistorySubjectError,
  bg.UUIDError,
  tools.DayIsoIdError,
  tools.EmailError,
  tools.ExtensionError,
  tools.LanguageError,
  tools.ObjectKeyError,
  tools.TimestampValueError,
]);

const invariants = new bg.ErrorClassifierInvariantStrategy([
  Newsletter.Invariants,
  Showcase.Invariants,
  bg.Preferences.Invariants,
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
