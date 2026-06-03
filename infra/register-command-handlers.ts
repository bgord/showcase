import * as bg from "@bgord/bun";
import * as Campaigns from "+campaigns";
import { languages } from "+languages";
import * as Newsletter from "+newsletter";
import * as Showcase from "+showcase";
import type { BootstrapType } from "+infra/bootstrap";

export function registerCommandHandlers({ Adapters, Tools }: BootstrapType) {
  const deps = { ...Adapters.System, ...Tools };

  Tools.CommandBus.on(
    bg.Preferences.Commands.SET_USER_LANGUAGE_COMMAND,
    bg.Preferences.CommandHandlers.handleSetUserLanguageCommand(languages, {
      ...deps,
      UserLanguageQuery: Adapters.Preferences.UserLanguageQuery,
    }),
  );

  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGN_UP_REQUEST_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignUpRequestCommand({
      ...deps,
      GetEmailCountQuery: Adapters.Newsletter.GetEmailCountQuery,
      repo: Adapters.Newsletter.NewsletterSignUpRepository,
    }),
  );
  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGN_UP_CONFIRM_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignUpConfirmCommand(
      Adapters.Newsletter.NewsletterSignUpRepository,
    ),
  );
  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGN_UP_EXPIRE_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignUpExpireCommand(
      Adapters.Newsletter.NewsletterSignUpRepository,
    ),
  );
  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGN_UP_UNSUBSCRIBE_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignUpUnsubscribeCommand(
      Adapters.Newsletter.NewsletterSignUpRepository,
    ),
  );
  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGN_UP_CONFIRMATION_RESEND_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignUpConfirmationResendCommand(
      Adapters.Newsletter.NewsletterSignUpRepository,
    ),
  );

  Tools.CommandBus.on(
    Showcase.Commands.RESOURCE_DELETE_COMMAND,
    Showcase.CommandHandlers.handleResourceDeleteCommand(Adapters.Showcase.ResourceRepository),
  );
  Tools.CommandBus.on(
    Showcase.Commands.RESOURCE_PUBLICATION_CANCEL_COMMAND,
    Showcase.CommandHandlers.handleResourcePublicationCancelCommand(Adapters.Showcase.ResourceRepository),
  );
  Tools.CommandBus.on(
    Showcase.Commands.RESOURCE_PUBLICATION_SCHEDULE_COMMAND,
    Showcase.CommandHandlers.handleResourcePublicationScheduleCommand(Adapters.Showcase.ResourceRepository),
  );
  Tools.CommandBus.on(
    Showcase.Commands.RESOURCE_PUBLISH_COMMAND,
    Showcase.CommandHandlers.handleResourcePublishCommand(Adapters.Showcase.ResourceRepository),
  );
  Tools.CommandBus.on(
    Showcase.Commands.RESOURCE_UNPUBLISH_COMMAND,
    Showcase.CommandHandlers.handleResourceUnpublishCommand(Adapters.Showcase.ResourceRepository),
  );

  Tools.CommandBus.on(
    Showcase.Commands.PHOTO_UPLOAD_COMMAND,
    Showcase.CommandHandlers.handlePhotoUploadCommand({
      ...deps,
      PhotoRepository: Adapters.Showcase.PhotoRepository,
      ResourceManager: new Showcase.Services.ResourceManager({
        ...deps,
        ResourceExistsQuery: Adapters.Showcase.ResourceExistsQuery,
        repo: Adapters.Showcase.ResourceRepository,
      }),
    }),
  );
  Tools.CommandBus.on(
    Showcase.Commands.PHOTO_DELETE_COMMAND,
    Showcase.CommandHandlers.handlePhotoDeleteCommand({ ...deps, repo: Adapters.Showcase.PhotoRepository }),
  );

  Tools.CommandBus.on(
    Showcase.Commands.AUDIO_UPLOAD_COMMAND,
    Showcase.CommandHandlers.handleAudioUploadCommand({
      ...deps,
      AudioRepository: Adapters.Showcase.AudioRepository,
      ResourceManager: new Showcase.Services.ResourceManager({
        ...deps,
        ResourceExistsQuery: Adapters.Showcase.ResourceExistsQuery,
        repo: Adapters.Showcase.ResourceRepository,
      }),
    }),
  );
  Tools.CommandBus.on(
    Showcase.Commands.AUDIO_DELETE_COMMAND,
    Showcase.CommandHandlers.handleAudioDeleteCommand({ ...deps, repo: Adapters.Showcase.AudioRepository }),
  );

  Tools.CommandBus.on(
    Showcase.Commands.VIDEO_UPLOAD_COMMAND,
    Showcase.CommandHandlers.handleVideoUploadCommand({
      ...deps,
      VideoRepository: Adapters.Showcase.VideoRepository,
      ResourceManager: new Showcase.Services.ResourceManager({
        ...deps,
        ResourceExistsQuery: Adapters.Showcase.ResourceExistsQuery,
        repo: Adapters.Showcase.ResourceRepository,
      }),
    }),
  );
  Tools.CommandBus.on(
    Showcase.Commands.VIDEO_DELETE_COMMAND,
    Showcase.CommandHandlers.handleVideoDeleteCommand({ ...deps, repo: Adapters.Showcase.VideoRepository }),
  );

  Tools.CommandBus.on(
    Campaigns.Commands.CAMPAIGN_REQUEST_COMMAND,
    Campaigns.CommandHandlers.handleCampaignRequestCommand({
      ...deps,
      CampaignRequestedTodayCountQuery: Adapters.Campaigns.CampaignRequestedTodayCountQuery,
      MailingListRecipientsCountOHQ: Adapters.Newsletter.MailingListRecipientsCountOHQ,
    }),
  );
}
