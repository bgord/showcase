import * as bg from "@bgord/bun";
import type * as Newsletter from "+newsletter";
import type * as Publishing from "+publishing";
import type * as Showcase from "+showcase";

type Dependencies = { Logger: bg.LoggerPort };

type AcceptedCommand =
  | Newsletter.Commands.NewsletterSignupRequestCommandType
  | Newsletter.Commands.NewsletterSignupConfirmCommandType
  | Newsletter.Commands.NewsletterSignupExpireCommandType
  | Newsletter.Commands.NewsletterSignupUnsubscribeCommandType
  | Newsletter.Commands.NewsletterSignupConfirmationResendCommandType
  | Showcase.Commands.PhotoUploadCommandType
  | Showcase.Commands.PhotoDeleteCommandType
  | Showcase.Commands.AudioUploadCommandType
  | Showcase.Commands.AudioDeleteCommandType
  | Showcase.Commands.VideoUploadCommandType
  | Showcase.Commands.VideoDeleteCommandType
  | Publishing.Commands.ResourceDeleteCommandType
  | Publishing.Commands.ResourcePublishCommandType
  | Publishing.Commands.ResourceUnpublishCommandType
  | Publishing.Commands.ResourcePublicationScheduleCommandType
  | Publishing.Commands.ResourcePublicationCancelCommandType
  | bg.Preferences.Commands.SetUserLanguageCommandType;

export function createCommandBus(deps: Dependencies): bg.CommandBusPort<AcceptedCommand> {
  const inner = new bg.CommandBusEmitteryAdapter<AcceptedCommand>();

  return new bg.CommandBusWithLoggerAdapter<AcceptedCommand>({ inner, ...deps });
}
