import * as bg from "@bgord/bun";
import * as Campaigns from "+campaigns";
import { languages } from "+languages";
import * as Newsletter from "+newsletter";
import * as Showcase from "+showcase";
import type { BootstrapType } from "+infra/bootstrap";
import type { EnvironmentResultType } from "+infra/env";
import { registerProjectors } from "+infra/register-projectors";

export function registerEventHandlers(Env: EnvironmentResultType, { Adapters, Tools }: BootstrapType) {
  const deps = { ...Adapters.System, ...Tools };

  // Projections
  registerProjectors({ Adapters, Tools });

  // Policies
  new bg.Preferences.Policies.SetDefaultUserLanguage(languages.fallback, deps);
  new bg.Auth.Policies.EventStreamEraser(deps);
  new Newsletter.Policies.NewsletterSignUpConfirmationNotifier({
    ...deps,
    BASE_URL: Env.BASE_URL,
    EMAIL_FROM: Env.EMAIL_FROM,
  });
  new Newsletter.Policies.NewsletterSignUpExpirer({
    ...deps,
    ListNewsletterSignUpsExpiredQuery: Adapters.Newsletter.ListNewsletterSignUpsExpiredQuery,
  });
  new Showcase.Policies.ResourceScheduledPublisher({
    ...deps,
    ListResourcesScheduledForPublicationQuery: Adapters.Showcase.ListResourcesScheduledForPublicationQuery,
  });
  new Showcase.Policies.ContentDeleter({
    ...deps,
    AudioRepository: Adapters.Showcase.AudioRepository,
    VideoRepository: Adapters.Showcase.VideoRepository,
    PhotoRepository: Adapters.Showcase.PhotoRepository,
  });
  new Campaigns.Policies.CampaignBroadcaster({
    ...deps,
    MailingListOHQ: Adapters.Newsletter.MailingListOHQ,
    EMAIL_FROM: Env.EMAIL_FROM,
    resolver: new Campaigns.Services.CampaignContentResolverResourcePublishedAdapter(
      { BASE_URL: Env.BASE_URL },
      {
        PublishedAudioGetOHQ: Adapters.Showcase.PublishedAudioGetOHQ,
        PublishedVideoGetOHQ: Adapters.Showcase.PublishedVideoGetOHQ,
        PublishedPhotoGetOHQ: Adapters.Showcase.PublishedPhotoGetOHQ,
        ...deps,
      },
    ),
  });
  new Campaigns.Policies.ResourcePublishedCampaignScheduler(deps);
}
