import * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";

type Dependencies = { Logger: bg.LoggerPort };

type AcceptedCommand =
  | Newsletter.Commands.NewsletterSignupRequestCommandType
  | Newsletter.Commands.NewsletterSignupConfirmCommandType
  | Newsletter.Commands.NewsletterSignupExpireCommandType
  | Newsletter.Commands.NewsletterSignupUnsubscribeCommandType
  | Newsletter.Commands.NewsletterSignupConfirmationResendCommandType
  | bg.Preferences.Commands.SetUserLanguageCommandType;

export function createCommandBus(deps: Dependencies): bg.CommandBusPort<AcceptedCommand> {
  const inner = new bg.CommandBusEmitteryAdapter<AcceptedCommand>();

  return new bg.CommandBusWithLoggerAdapter<AcceptedCommand>({ inner, ...deps });
}
