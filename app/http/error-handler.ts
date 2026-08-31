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

const http = new bg.ErrorClassifierHttpExceptionHonoStrategy({
  known: [
    bg.ShieldAuthStrategyError.Rejected,
    bg.ShieldTimeoutStrategyError.Rejected,
    bg.ShieldRateLimitStrategyError.Rejected,
    bg.ShieldCsrfStrategyError.Rejected,
    bg.ShieldBasicAuthStrategyError.Rejected,
    bg.ShieldHcaptchaLocalStrategyError.Rejected,
    bg.FileUploaderError.MissingFile,
    bg.FileUploaderError.EmptyFile,
    bg.FileUploaderError.InvalidMime,
    bg.FileUploaderError.SizeLimit,
  ],
});

const validation = new bg.ErrorClassifierValidationStrategy({
  validationErrors: [
    bg.HashValueError.InvalidHex,
    bg.HashValueError.Type,
    bg.History.VO.HistorySubjectError.TooLong,
    bg.UUIDError.Type,
    tools.LanguageError.Type,
    ...Object.values(tools.TimestampValueError),
    ...Object.values(tools.EmailError),
    ...Object.values(tools.ObjectKeyError),
    ...Object.values(tools.DayIsoIdError),
    ...Object.values(Showcase.VO.TitleError),
    ...Object.values(Showcase.VO.LocationError),
  ],
});

const invariants = new bg.ErrorClassifierInvariantStrategy({
  invariants: Object.values({
    ...bg.Preferences.Invariants,
    ...Newsletter.Invariants,
    ...Showcase.Invariants,
  }),
});

const unknown = new bg.ErrorClassifierUnknownStrategy();

export class ErrorHandler {
  static handle: (deps: Dependencies) => hono.ErrorHandler = (deps) =>
    new bg.ErrorHonoHandler({
      classifiers: [
        messages,
        http,
        new bg.ErrorClassifierWithLoggerStrategy({ operation: "validation" }, { inner: validation, ...deps }),
        new bg.ErrorClassifierWithLoggerStrategy(
          { operation: "domain_error" },
          { inner: invariants, ...deps },
        ),
      ],
      fallback: new bg.ErrorClassifierWithLoggerStrategy(
        { operation: "unknown_error" },
        { inner: unknown, ...deps },
      ),
    }).handle();
}
