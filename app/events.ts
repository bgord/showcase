import * as bg from "@bgord/node";
import Emittery from "emittery";

import * as Showcase from "../modules/showcase";
import * as PublishingEvents from "../modules/publishing/events";
import * as PublishingHandlers from "../modules/publishing/handlers";
import * as History from "../modules/history";
import * as Newsletter from "../modules/newsletter";

import * as infra from "../infra";

export const SERVER_STARTED_EVENT = "SERVER_STARTED_EVENT";

const EventLogger = new bg.EventLogger(infra.logger);

export const emittery = new Emittery<{
  AUDIO_UPLOADED_EVENT: Showcase.Events.AudioUploadedEventType;
  AUDIO_EDITED_EVENT: Showcase.Events.AudioEditedEventType;

  PHOTO_UPLOADED_EVENT: Showcase.Events.PhotoUploadedEventType;
  PHOTO_EDITED_EVENT: Showcase.Events.PhotoEditedEventType;
  PHOTO_REJECTED_EVENT: Showcase.Events.PhotoRejectedEventType;

  VIDEO_UPLOADED_EVENT: Showcase.Events.VideoUploadedEventType;
  VIDEO_EDITED_EVENT: Showcase.Events.VideoEditedEventType;

  RESOURCE_CREATED_EVENT: PublishingEvents.ResourceCreatedEventType;
  RESOURCE_PUBLISHED_EVENT: PublishingEvents.ResourcePublishedEventType;
  RESOURCE_REPUBLISHED_EVENT: PublishingEvents.ResourceRepublishedEventType;
  RESOURCE_UNPUBLISHED_EVENT: PublishingEvents.ResourceUnpublishedEventType;
  RESOURCE_DELETED_EVENT: PublishingEvents.ResourceDeletedEventType;
  PUBLICATION_SCHEDULED_EVENT: PublishingEvents.PublicationScheduledEventType;
  PUBLICATION_CANCELED_EVENT: PublishingEvents.PublicationCanceledEventType;

  HISTORY_POPULATED_EVENT: History.Events.HistoryPopulatedEventType;
  HISTORY_CLEARED_EVENT: History.Events.HistoryClearedEventType;

  NEWSLETTER_SIGNUP_REQUESTED: Newsletter.Events.NewsletterSignupRequestedEventType;
  NEWSLETTER_CONFIRMATION_EMAIL_SENT: Newsletter.Events.NewsletterConfirmationEmailSentEventType;
  NEWSLETTER_SIGNUP_CONFIRMED: Newsletter.Events.NewsletterSignupConfirmedEventType;
  NEWSLETTER_SIGNUP_UNSUBSCRIBED: Newsletter.Events.NewsletterSignupUnsubscribedEventType;
  NEWSLETTER_SIGNUP_EXPIRED: Newsletter.Events.NewsletterSignupExpiredEventType;
  NEWSLETTER_SCHEDULED: Newsletter.Events.NewsletteScheduledEventType;
}>({
  debug: { enabled: true, name: "infra/logger", logger: EventLogger.handle },
});

// Publishing ==================
emittery.on(
  PublishingEvents.RESOURCE_CREATED_EVENT,
  PublishingHandlers.onResourceCreatedEventHandler
);
emittery.on(
  PublishingEvents.RESOURCE_PUBLISHED_EVENT,
  PublishingHandlers.onResourcePublishedEventHandler
);
emittery.on(
  PublishingEvents.RESOURCE_REPUBLISHED_EVENT,
  PublishingHandlers.onResourceRepublishedEventHandler
);
emittery.on(
  PublishingEvents.RESOURCE_UNPUBLISHED_EVENT,
  PublishingHandlers.onResourceUnpublishedEventHandler
);
emittery.on(
  PublishingEvents.RESOURCE_DELETED_EVENT,
  PublishingHandlers.onResourceDeletedEventHandler
);
emittery.on(
  PublishingEvents.PUBLICATION_SCHEDULED_EVENT,
  PublishingHandlers.onPublicationScheduledEventHandler
);
emittery.on(
  PublishingEvents.PUBLICATION_CANCELED_EVENT,
  PublishingHandlers.onPublicationCanceledEventHandler
);
// =============================

// Audios ======================
emittery.on(
  Showcase.Events.AUDIO_UPLOADED_EVENT,
  Showcase.Handlers.onAudioUploadedEventHandler
);
emittery.on(
  Showcase.Events.AUDIO_EDITED_EVENT,
  Showcase.Handlers.onAudioEditedEventHandler
);
emittery.on(
  PublishingEvents.RESOURCE_DELETED_EVENT,
  Showcase.Handlers.onAudioDeletedEventHandler
);
// =============================

// Photos ======================
emittery.on(
  Showcase.Events.PHOTO_UPLOADED_EVENT,
  Showcase.Handlers.onPhotoUploadedEventHandler
);
emittery.on(
  Showcase.Events.PHOTO_EDITED_EVENT,
  Showcase.Handlers.onPhotoEditedEventHandler
);
emittery.on(
  Showcase.Events.PHOTO_REJECTED_EVENT,
  Showcase.Handlers.onPhotoRejectedEventHandler
);
emittery.on(
  PublishingEvents.RESOURCE_DELETED_EVENT,
  Showcase.Handlers.onPhotoDeletedEventHandler
);
// =============================

// Videos ======================
emittery.on(
  Showcase.Events.VIDEO_UPLOADED_EVENT,
  Showcase.Handlers.onVideoUploadedEventHandler
);
emittery.on(
  Showcase.Events.VIDEO_EDITED_EVENT,
  Showcase.Handlers.onVideoEditedEventHandler
);
emittery.on(
  PublishingEvents.RESOURCE_DELETED_EVENT,
  Showcase.Handlers.onVideoDeletedEventHandler
);
// =============================

// History =====================
emittery.on(
  History.Events.HISTORY_POPULATED_EVENT,
  History.Handlers.onHistoryPopulatedEventHandler
);
emittery.on(
  History.Events.HISTORY_CLEARED_EVENT,
  History.Handlers.onHistoryClearedEventHandler
);
// =============================

// Newsletter ==================
emittery.on(
  Newsletter.Events.NEWSLETTER_SIGNUP_REQUESTED,
  Newsletter.Handlers.onNewsletterSignupRequestedEventHandler
);
emittery.on(
  Newsletter.Events.NEWSLETTER_CONFIRMATION_EMAIL_SENT,
  Newsletter.Handlers.onNewsletterConfirmationEmailSentEventHandler
);
emittery.on(
  Newsletter.Events.NEWSLETTER_SIGNUP_CONFIRMED,
  Newsletter.Handlers.onNewsletterSignupConfirmedEventHandler
);
emittery.on(
  Newsletter.Events.NEWSLETTER_SIGNUP_UNSUBSCRIBED,
  Newsletter.Handlers.onNewsletterSignupUnsubscribedEventHandler
);
emittery.on(
  Newsletter.Events.NEWSLETTER_SIGNUP_EXPIRED,
  Newsletter.Handlers.onNewsletterSignupExpiredEventHandler
);
emittery.on(
  Newsletter.Events.NEWSLETTER_SCHEDULED,
  Newsletter.Handlers.onNewsletterScheduledEventHandler
);
