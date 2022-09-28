import * as bg from "@bgord/node";
import { z } from "zod";
import Emittery from "emittery";

import * as VO from "./value-objects";
import * as Repos from "./repositories";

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
      id: VO.PhotoId,
      height: VO.PhotoHeight,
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
    payload: z.object({
      id: VO.PhotoId,
      status: VO.PhotoStatus,
      publishedAt: VO.PhotoPublishedAt,
    }),
  })
);
export type PhotoPublishedEventType = z.infer<typeof PhotoPublishedEvent>;

Emittery.isDebugEnabled = true;

export const emittery = new Emittery<{
  PHOTO_UPLOADED_EVENT: PhotoUploadedEventType;
  PHOTO_PREPARED_EVENT: PhotoPreparedEventType;
  PHOTO_PUBLISHED_EVENT: PhotoPublishedEventType;
}>();

emittery.on(PHOTO_UPLOADED_EVENT, async (event) => {
  await Repos.PhotoRepository.create(event.payload);
});

emittery.on(PHOTO_PREPARED_EVENT, async (event) => {
  await Repos.PhotoRepository.prepare(event.payload);
});

emittery.on(PHOTO_PUBLISHED_EVENT, async (event) => {
  await Repos.PhotoRepository.publish(event.payload);
});
