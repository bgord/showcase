import * as bg from "@bgord/node";
import { z } from "zod";
import Emittery from "emittery";
import fs from "fs/promises";

import * as Publishing from "./modules/publishing";

import * as VO from "./value-objects";
import * as Repos from "./repositories";

import * as infra from "./infra";

export const SERVER_STARTED_EVENT = "SERVER_STARTED_EVENT";

export const PHOTO_UPLOADED_EVENT = "PHOTO_UPLOADED_EVENT";
export const PhotoUploadedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(PHOTO_UPLOADED_EVENT),
    version: z.literal(1),
    payload: VO.Photo,
  })
);
export type PhotoUploadedEventType = z.infer<typeof PhotoUploadedEvent>;

export const PHOTO_PUBLISHED_EVENT = "PHOTO_PUBLISHED_EVENT";
export const PhotoPublishedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(PHOTO_PUBLISHED_EVENT),
    version: z.literal(1),
    payload: VO.Photo._def.type.pick({ id: true, publishedAt: true }),
  })
);
export type PhotoPublishedEventType = z.infer<typeof PhotoPublishedEvent>;

export const PHOTO_UNPUBLISHED_EVENT = "PHOTO_UNPUBLISHED_EVENT";
export const PhotoUnpublishedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(PHOTO_UNPUBLISHED_EVENT),
    version: z.literal(1),
    payload: VO.Photo._def.type.pick({ id: true }),
  })
);
export type PhotoUnpublishedEventType = z.infer<typeof PhotoUnpublishedEvent>;

export const PHOTO_DELETED_EVENT = "PHOTO_DELETED_EVENT";
export const PhotoDeletedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(PHOTO_DELETED_EVENT),
    version: z.literal(1),
    payload: VO.Photo._def.type.pick({
      id: true,
      originalPath: true,
      path: true,
    }),
  })
);
export type PhotoDeletedEventType = z.infer<typeof PhotoDeletedEvent>;

export const PHOTO_EDITED_EVENT = "PHOTO_EDITED_EVENT";
export const PhotoEditedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(PHOTO_EDITED_EVENT),
    version: z.literal(1),
    payload: VO.Photo._def.type.pick({
      id: true,
      title: true,
      date: true,
      location: true,
    }),
  })
);
export type PhotoEditedEventType = z.infer<typeof PhotoEditedEvent>;

export const AUDIO_UPLOADED_EVENT = "AUDIO_UPLOADED_EVENT";
export const AudioUploadedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(AUDIO_UPLOADED_EVENT),
    version: z.literal(1),
    payload: VO.Audio,
  })
);
export type AudioUploadedEventType = z.infer<typeof AudioUploadedEvent>;

export const AUDIO_PUBLISHED_EVENT = "AUDIO_PUBLISHED_EVENT";
export const AudioPublishedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(AUDIO_PUBLISHED_EVENT),
    version: z.literal(1),
    payload: VO.Audio._def.type.pick({ id: true, publishedAt: true }),
  })
);
export type AudioPublishedEventType = z.infer<typeof AudioPublishedEvent>;

export const AUDIO_UNPUBLISHED_EVENT = "AUDIO_UNPUBLISHED_EVENT";
export const AudioUnpublishedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(AUDIO_UNPUBLISHED_EVENT),
    version: z.literal(1),
    payload: VO.Audio._def.type.pick({ id: true }),
  })
);
export type AudioUnpublishedEventType = z.infer<typeof AudioUnpublishedEvent>;

export const AUDIO_DELETED_EVENT = "AUDIO_DELETED_EVENT";
export const AudioDeletedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(AUDIO_DELETED_EVENT),
    version: z.literal(1),
    payload: VO.Audio._def.type.pick({ id: true, path: true }),
  })
);
export type AudioDeletedEventType = z.infer<typeof AudioDeletedEvent>;

export const AUDIO_EDITED_EVENT = "AUDIO_EDITED_EVENT";
export const AudioEditedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(AUDIO_EDITED_EVENT),
    version: z.literal(1),
    payload: VO.Audio._def.type.pick({ id: true, title: true, date: true }),
  })
);
export type AudioEditedEventType = z.infer<typeof AudioEditedEvent>;

const EventLogger = new bg.EventLogger(infra.logger);

export const emittery = new Emittery<{
  SERVER_STARTED_EVENT: undefined;
  AUDIO_UPLOADED_EVENT: AudioUploadedEventType;
  AUDIO_PUBLISHED_EVENT: AudioPublishedEventType;
  AUDIO_UNPUBLISHED_EVENT: AudioUnpublishedEventType;
  AUDIO_DELETED_EVENT: AudioDeletedEventType;
  AUDIO_EDITED_EVENT: AudioEditedEventType;
  PHOTO_UPLOADED_EVENT: PhotoUploadedEventType;
  PHOTO_PUBLISHED_EVENT: PhotoPublishedEventType;
  PHOTO_UNPUBLISHED_EVENT: PhotoUnpublishedEventType;
  PHOTO_DELETED_EVENT: PhotoDeletedEventType;
  PHOTO_EDITED_EVENT: PhotoEditedEventType;

  RESOURCE_CREATED_EVENT: Publishing.Events.ResourceCreatedEventType;
  RESOURCE_PUBLISHED_EVENT: Publishing.Events.ResourcePublishedEventType;
  RESOURCE_UNPUBLISHED_EVENT: Publishing.Events.ResourceUnpublishedEventType;
  RESOURCE_DELETED_EVENT: Publishing.Events.ResourceDeletedEventType;
}>({
  debug: { enabled: true, name: "infra/logger", logger: EventLogger.handle },
});

emittery.on(AUDIO_UPLOADED_EVENT, async (event) => {
  await Repos.AudioRepository.create(event.payload);
});

emittery.on(AUDIO_PUBLISHED_EVENT, async (event) => {
  await Repos.AudioRepository.publish(event.payload);
});

emittery.on(AUDIO_UNPUBLISHED_EVENT, async (event) => {
  await Repos.AudioRepository.unpublish(event.payload);
});

emittery.on(AUDIO_DELETED_EVENT, async (event) => {
  await Repos.AudioRepository.delete(event.payload);
  try {
    await fs.unlink(event.payload.path);
  } catch (error) {
    infra.logger.error({
      message: `Error while deleting an audio file [id=${event.payload.id}]`,
      operation: "audio_file_delete",
    });
  }
});

emittery.on(AUDIO_EDITED_EVENT, async (event) => {
  await Repos.AudioRepository.edit(event.payload);
});

emittery.on(PHOTO_UPLOADED_EVENT, async (event) => {
  await Repos.PhotoRepository.create(event.payload);
});

emittery.on(PHOTO_PUBLISHED_EVENT, async (event) => {
  await Repos.PhotoRepository.publish(event.payload);
});

emittery.on(PHOTO_UNPUBLISHED_EVENT, async (event) => {
  await Repos.PhotoRepository.unpublish(event.payload);
});

emittery.on(PHOTO_DELETED_EVENT, async (event) => {
  await Repos.PhotoRepository.delete(event.payload);

  try {
    await fs.unlink(event.payload.originalPath);

    if (event.payload.path) {
      await fs.unlink(event.payload.path);
      await fs.unlink(`${event.payload.path}.br`);
      await fs.unlink(`${event.payload.path}.gz`);
    }
  } catch (error) {
    infra.logger.error({
      message: `Error while deleting a photo file [id=${event.payload.id}]`,
      operation: "photo_file_delete",
    });
  }
});

emittery.on(PHOTO_EDITED_EVENT, async (event) => {
  await Repos.PhotoRepository.edit(event.payload);
});

emittery.on(SERVER_STARTED_EVENT, async () => {
  const entries = await Repos.SitemapRepository.getEntries();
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
