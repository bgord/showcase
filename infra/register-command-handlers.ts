import * as bg from "@bgord/bun";
import { languages } from "+languages";
import * as Newsletter from "+newsletter";
import * as Publishing from "+publishing";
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
    Newsletter.Commands.NEWSLETTER_SIGNUP_REQUEST_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignupRequestCommand({
      ...deps,
      GetEmailCountQuery: Adapters.Newsletter.GetEmailCountQuery,
      repo: Adapters.Newsletter.NewsletterSignupRepository,
    }),
  );
  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGNUP_CONFIRM_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignupConfirmCommand(
      Adapters.Newsletter.NewsletterSignupRepository,
    ),
  );
  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGNUP_EXPIRE_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignupExpireCommand(
      Adapters.Newsletter.NewsletterSignupRepository,
    ),
  );
  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGNUP_UNSUBSCRIBE_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignupUnsubscribeCommand(
      Adapters.Newsletter.NewsletterSignupRepository,
    ),
  );
  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGNUP_CONFIRMATION_RESEND_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignupConfirmationResendCommand(
      Adapters.Newsletter.NewsletterSignupRepository,
    ),
  );

  Tools.CommandBus.on(
    Publishing.Commands.RESOURCE_DELETE_COMMAND,
    Publishing.CommandHandlers.handleResourceDeleteCommand(Adapters.Publishing.ResourceRepository),
  );
  Tools.CommandBus.on(
    Publishing.Commands.RESOURCE_PUBLICATION_CANCEL_COMMAND,
    Publishing.CommandHandlers.handleResourcePublicationCancelCommand(Adapters.Publishing.ResourceRepository),
  );
  Tools.CommandBus.on(
    Publishing.Commands.RESOURCE_PUBLICATION_SCHEDULE_COMMAND,
    Publishing.CommandHandlers.handleResourcePublicationScheduleCommand(
      Adapters.Publishing.ResourceRepository,
    ),
  );
  Tools.CommandBus.on(
    Publishing.Commands.RESOURCE_PUBLISH_COMMAND,
    Publishing.CommandHandlers.handleResourcePublishCommand(Adapters.Publishing.ResourceRepository),
  );
  Tools.CommandBus.on(
    Publishing.Commands.RESOURCE_UNPUBLISH_COMMAND,
    Publishing.CommandHandlers.handleResourceUnpublishCommand(Adapters.Publishing.ResourceRepository),
  );

  Tools.CommandBus.on(
    Showcase.Commands.PHOTO_UPLOAD_COMMAND,
    Showcase.CommandHandlers.handlePhotoUploadCommand({
      ...deps,
      PhotoRepository: Adapters.Showcase.PhotoRepository,
      ResourceManager: new Publishing.OHS.ResourceManager({
        ...deps,
        ResourceExistsQuery: Adapters.Publishing.ResourceExistsQuery,
        repo: Adapters.Publishing.ResourceRepository,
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
      ResourceManager: new Publishing.OHS.ResourceManager({
        ...deps,
        ResourceExistsQuery: Adapters.Publishing.ResourceExistsQuery,
        repo: Adapters.Publishing.ResourceRepository,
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
      ResourceManager: new Publishing.OHS.ResourceManager({
        ...deps,
        ResourceExistsQuery: Adapters.Publishing.ResourceExistsQuery,
        repo: Adapters.Publishing.ResourceRepository,
      }),
    }),
  );
  Tools.CommandBus.on(
    Showcase.Commands.VIDEO_DELETE_COMMAND,
    Showcase.CommandHandlers.handleVideoDeleteCommand({ ...deps, repo: Adapters.Showcase.VideoRepository }),
  );
}
