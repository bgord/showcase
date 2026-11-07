import * as bg from "@bgord/bun";
import type * as Campaigns from "+campaigns";
import type * as Newsletter from "+newsletter";
import type * as Showcase from "+showcase";

type Dependencies = { Logger: bg.LoggerPort; Clock: bg.ClockPort };

type AcceptedCommand =
  | Newsletter.Commands.NewsletterSignUpRequestCommandType
  | Newsletter.Commands.NewsletterSignUpConfirmCommandType
  | Newsletter.Commands.NewsletterSignUpExpireCommandType
  | Newsletter.Commands.NewsletterSignUpUnsubscribeCommandType
  | Newsletter.Commands.NewsletterSignUpConfirmationResendCommandType
  | Showcase.Commands.PhotoUploadCommandType
  | Showcase.Commands.PhotoDeleteCommandType
  | Showcase.Commands.AudioUploadCommandType
  | Showcase.Commands.AudioDeleteCommandType
  | Showcase.Commands.VideoUploadCommandType
  | Showcase.Commands.VideoDeleteCommandType
  | Showcase.Commands.ResourceDeleteCommandType
  | Showcase.Commands.ResourcePublishCommandType
  | Showcase.Commands.ResourceUnpublishCommandType
  | Showcase.Commands.ResourcePublicationScheduleCommandType
  | Showcase.Commands.ResourcePublicationCancelCommandType
  | Campaigns.Commands.CampaignRequestCommandType
  | bg.Preferences.Commands.SetUserLanguageCommandType;

export function createCommandBus(deps: Dependencies): bg.CommandBusPort<AcceptedCommand> {
  const inMemory = new bg.CommandBusInMemoryAdapter<AcceptedCommand>();
  const inner = new bg.CommandBusStrictAdapter<AcceptedCommand>({ inner: inMemory });

  return new bg.CommandBusWithLoggerAdapter<AcceptedCommand>({ inner, ...deps });
}
