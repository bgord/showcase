import * as bg from "@bgord/bun";
import * as Newsletter from "+newsletter";
import * as Publishing from "+publishing";

type Dependencies = { Logger: bg.LoggerPort };

type AcceptedCommand =
  | Newsletter.Commands.NewsletterSignupRequestCommandType
  | Newsletter.Commands.NewsletterSignupConfirmCommandType
  | Newsletter.Commands.NewsletterSignupExpireCommandType
  | Newsletter.Commands.NewsletterSignupUnsubscribeCommandType
  | Newsletter.Commands.NewsletterSignupConfirmationResendCommandType
  | Publishing.Commands.ResourceCreateCommandType
  | Publishing.Commands.ResourceDeleteCommandType
  | Publishing.Commands.ResourcePublishCommandType
  | Publishing.Commands.ResourceRepublishCommandType
  | Publishing.Commands.ResourceUnpublishCommandType
  | Publishing.Commands.ResourcePublicationScheduleCommandType
  | Publishing.Commands.ResourcePublicationCancelCommandType
  | bg.Preferences.Commands.SetUserLanguageCommandType;

export function createCommandBus(deps: Dependencies): bg.CommandBusPort<AcceptedCommand> {
  const inner = new bg.CommandBusEmitteryAdapter<AcceptedCommand>();

  return new bg.CommandBusWithLoggerAdapter<AcceptedCommand>({ inner, ...deps });
}
