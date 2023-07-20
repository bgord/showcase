import * as bg from "@bgord/node";
import Emittery from "emittery";

import * as Publishing from "./modules/publishing";
import * as Showcase from "./modules/showcase";

import * as infra from "./infra";

export const SERVER_STARTED_EVENT = "SERVER_STARTED_EVENT";

const EventLogger = new bg.EventLogger(infra.logger);

export const emittery = new Emittery<{
  SERVER_STARTED_EVENT: undefined;

  AUDIO_UPLOADED_EVENT: Showcase.Events.AudioUploadedEventType;
  AUDIO_EDITED_EVENT: Showcase.Events.AudioEditedEventType;

  PHOTO_UPLOADED_EVENT: Showcase.Events.PhotoUploadedEventType;
  PHOTO_EDITED_EVENT: Showcase.Events.PhotoEditedEventType;

  RESOURCE_CREATED_EVENT: Publishing.Events.ResourceCreatedEventType;
  RESOURCE_PUBLISHED_EVENT: Publishing.Events.ResourcePublishedEventType;
  RESOURCE_UNPUBLISHED_EVENT: Publishing.Events.ResourceUnpublishedEventType;
  RESOURCE_DELETED_EVENT: Publishing.Events.ResourceDeletedEventType;
}>({
  debug: { enabled: true, name: "infra/logger", logger: EventLogger.handle },
});

emittery.on(SERVER_STARTED_EVENT, async () => {
  const entries = await Showcase.Repos.SitemapRepository.getEntries();
  await bg.Sitemap.save({ BASE_URL: infra.Env.BASE_URL, entries });

  infra.logger.info({
    message: "Sitemap regenerated",
    operation: "sitemap_generate_success",
  });
});

// Publishing ==================
emittery.on(
  Publishing.Events.RESOURCE_CREATED_EVENT,
  Publishing.Handlers.onResourceCreatedEventHandler
);
emittery.on(
  Publishing.Events.RESOURCE_PUBLISHED_EVENT,
  Publishing.Handlers.onResourcePublishedEventHandler
);
emittery.on(
  Publishing.Events.RESOURCE_UNPUBLISHED_EVENT,
  Publishing.Handlers.onResourceUnpublishedEventHandler
);
emittery.on(
  Publishing.Events.RESOURCE_DELETED_EVENT,
  Publishing.Handlers.onResourceDeletedEventHandler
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
  Publishing.Events.RESOURCE_DELETED_EVENT,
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
  Publishing.Events.RESOURCE_DELETED_EVENT,
  Showcase.Handlers.onPhotoDeletedEventHandler
);
// =============================
