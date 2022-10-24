import * as bg from "@bgord/node";
import { z } from "zod";
import Emittery from "emittery";
import fs from "fs/promises";

import * as VO from "./value-objects";
import * as Repos from "./repositories";
import { Env } from "./env";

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

export const PHOTO_PREPARED_EVENT = "PHOTO_PREPARED_EVENT";
export const PhotoPreparedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(PHOTO_PREPARED_EVENT),
    version: z.literal(1),
    payload: z.object({
      height: VO.PhotoHeight,
      id: VO.PhotoId,
      name: VO.PhotoName,
      path: VO.PhotoPath,
      sizeInBytes: VO.PhotoSizeInBytes,
      status: VO.PhotoStatus,
      width: VO.PhotoWidth,
    }),
  })
);
export type PhotoPreparedEventType = z.infer<typeof PhotoPreparedEvent>;

export const PHOTO_PUBLISHED_EVENT = "PHOTO_PUBLISHED_EVENT";
export const PhotoPublishedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(PHOTO_PUBLISHED_EVENT),
    version: z.literal(1),
    payload: z.object({ id: VO.PhotoId, publishedAt: VO.PhotoPublishedAt }),
  })
);
export type PhotoPublishedEventType = z.infer<typeof PhotoPublishedEvent>;

export const PHOTO_UNPUBLISHED_EVENT = "PHOTO_UNPUBLISHED_EVENT";
export const PhotoUnpublishedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(PHOTO_UNPUBLISHED_EVENT),
    version: z.literal(1),
    payload: z.object({ id: VO.PhotoId }),
  })
);
export type PhotoUnpublishedEventType = z.infer<typeof PhotoUnpublishedEvent>;

export const PHOTO_DELETED_EVENT = "PHOTO_DELETED_EVENT";
export const PhotoDeletedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(PHOTO_DELETED_EVENT),
    version: z.literal(1),
    payload: z.object({
      id: VO.PhotoId,
      originalPath: VO.PhotoPath,
      path: VO.PhotoPath,
    }),
  })
);
export type PhotoDeletedEventType = z.infer<typeof PhotoDeletedEvent>;

export const PHOTO_EDITED_EVENT = "PHOTO_EDITED_EVENT";
export const PhotoEditedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(PHOTO_EDITED_EVENT),
    version: z.literal(1),
    payload: z.object({
      id: VO.PhotoId,
      title: VO.PhotoTitle,
      date: VO.PhotoDate,
      location: VO.PhotoLocation,
    }),
  })
);
export type PhotoEditedEventType = z.infer<typeof PhotoEditedEvent>;

export const PHOTO_SPOTLIGHTED_EVENT = "PHOTO_SPOTLIGHTED_EVENT";
export const PhotoSpotlightedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(PHOTO_SPOTLIGHTED_EVENT),
    version: z.literal(1),
    payload: z.object({ id: VO.PhotoId }),
  })
);
export type PhotoSpotlightedEventType = z.infer<typeof PhotoSpotlightedEvent>;

export const PHOTO_UNSPOTLIGHTED_EVENT = "PHOTO_UNSPOTLIGHTED_EVENT";
export const PhotoUnspotlightedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(PHOTO_UNSPOTLIGHTED_EVENT),
    version: z.literal(1),
    payload: z.object({ id: VO.PhotoId }),
  })
);
export type PhotoUnspotlightedEventType = z.infer<
  typeof PhotoUnspotlightedEvent
>;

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
    payload: z.object({ id: VO.AudioId, publishedAt: VO.AudioPublishedAt }),
  })
);
export type AudioPublishedEventType = z.infer<typeof AudioPublishedEvent>;

export const AUDIO_UNPUBLISHED_EVENT = "AUDIO_UNPUBLISHED_EVENT";
export const AudioUnpublishedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(AUDIO_UNPUBLISHED_EVENT),
    version: z.literal(1),
    payload: z.object({ id: VO.AudioId }),
  })
);
export type AudioUnpublishedEventType = z.infer<typeof AudioUnpublishedEvent>;

export const AUDIO_DELETED_EVENT = "AUDIO_DELETED_EVENT";
export const AudioDeletedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(AUDIO_DELETED_EVENT),
    version: z.literal(1),
    payload: z.object({ id: VO.AudioId, path: VO.AudioPath }),
  })
);
export type AudioDeletedEventType = z.infer<typeof AudioDeletedEvent>;

export const AUDIO_EDITED_EVENT = "AUDIO_EDITED_EVENT";
export const AudioEditedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(AUDIO_EDITED_EVENT),
    version: z.literal(1),
    payload: z.object({
      id: VO.AudioId,
      title: VO.AudioTitle,
      date: VO.AudioDate,
    }),
  })
);
export type AudioEditedEventType = z.infer<typeof AudioEditedEvent>;

Emittery.isDebugEnabled = true;

export const emittery = new Emittery<{
  SERVER_STARTED_EVENT: undefined;
  AUDIO_UPLOADED_EVENT: AudioUploadedEventType;
  AUDIO_PUBLISHED_EVENT: AudioPublishedEventType;
  AUDIO_UNPUBLISHED_EVENT: AudioUnpublishedEventType;
  AUDIO_DELETED_EVENT: AudioDeletedEventType;
  AUDIO_EDITED_EVENT: AudioEditedEventType;
  PHOTO_UPLOADED_EVENT: PhotoUploadedEventType;
  PHOTO_PREPARED_EVENT: PhotoPreparedEventType;
  PHOTO_PUBLISHED_EVENT: PhotoPublishedEventType;
  PHOTO_UNPUBLISHED_EVENT: PhotoUnpublishedEventType;
  PHOTO_DELETED_EVENT: PhotoDeletedEventType;
  PHOTO_EDITED_EVENT: PhotoEditedEventType;
  PHOTO_SPOTLIGHTED_EVENT: PhotoSpotlightedEventType;
  PHOTO_UNSPOTLIGHTED_EVENT: PhotoUnspotlightedEventType;
}>();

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
    console.error(error);
    bg.Reporter.error(
      `Error while deleting an audio file [id=${event.payload.id}]`
    );
  }
});

emittery.on(AUDIO_EDITED_EVENT, async (event) => {
  await Repos.AudioRepository.edit(event.payload);
});

emittery.on(PHOTO_UPLOADED_EVENT, async (event) => {
  await Repos.PhotoRepository.create(event.payload);
});

emittery.on(PHOTO_PREPARED_EVENT, async (event) => {
  await Repos.PhotoRepository.prepare(event.payload);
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
    await fs.unlink(event.payload.path);
    await fs.unlink(`${event.payload.path}.br`);
    await fs.unlink(`${event.payload.path}.gz`);
  } catch (error) {
    console.error(error);
    bg.Reporter.error(
      `Error while deleting a photo file [id=${event.payload.id}]`
    );
  }
});

emittery.on(PHOTO_EDITED_EVENT, async (event) => {
  await Repos.PhotoRepository.edit(event.payload);
});

emittery.on(PHOTO_SPOTLIGHTED_EVENT, async (event) => {
  await Repos.PhotoRepository.spotlight(event.payload);
});

emittery.on(PHOTO_UNSPOTLIGHTED_EVENT, async (event) => {
  await Repos.PhotoRepository.unspotlight(event.payload);
});

emittery.on(SERVER_STARTED_EVENT, async () => {
  const entries = await Repos.SitemapRepository.getEntries();
  await bg.Sitemap.save({ BASE_URL: Env.BASE_URL, entries });
  bg.Reporter.success("Sitemap regenerated");
});
