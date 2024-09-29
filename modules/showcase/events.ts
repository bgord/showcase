import * as bg from "@bgord/node";
import { z } from "zod";

import * as VO from "./value-objects";

export const AUDIO_UPLOADED_EVENT = "AUDIO_UPLOADED_EVENT";
export const AudioUploadedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(AUDIO_UPLOADED_EVENT),
  version: z.literal(1),
  payload: VO.Audio,
});
export type AudioUploadedEventType = z.infer<typeof AudioUploadedEvent>;

export const AUDIO_EDITED_EVENT = "AUDIO_EDITED_EVENT";
export const AudioEditedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(AUDIO_EDITED_EVENT),
  version: z.literal(1),
  payload: VO.Audio.pick({ id: true, title: true, date: true }),
});
export type AudioEditedEventType = z.infer<typeof AudioEditedEvent>;

export const PHOTO_UPLOADED_EVENT = "PHOTO_UPLOADED_EVENT";
export const PhotoUploadedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(PHOTO_UPLOADED_EVENT),
  version: z.literal(1),
  payload: VO.Photo,
});
export type PhotoUploadedEventType = z.infer<typeof PhotoUploadedEvent>;

export const PHOTO_EDITED_EVENT = "PHOTO_EDITED_EVENT";
export const PhotoEditedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(PHOTO_EDITED_EVENT),
  version: z.literal(1),
  payload: VO.Photo.pick({
    id: true,
    title: true,
    date: true,
    location: true,
  }),
});
export type PhotoEditedEventType = z.infer<typeof PhotoEditedEvent>;

export const PHOTO_REJECTED_EVENT = "PHOTO_REJECTED_EVENT";
export const PhotoRejectedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(PHOTO_REJECTED_EVENT),
  version: z.literal(1),
  payload: VO.Photo.pick({ id: true }).merge(
    z.object({ rejectedAt: bg.Schema.Timestamp }),
  ),
});
export type PhotoRejectedEventType = z.infer<typeof PhotoRejectedEvent>;

export const VIDEO_UPLOADED_EVENT = "VIDEO_UPLOADED_EVENT";
export const VideoUploadedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(VIDEO_UPLOADED_EVENT),
  version: z.literal(1),
  payload: VO.Video,
});
export type VideoUploadedEventType = z.infer<typeof VideoUploadedEvent>;

export const VIDEO_EDITED_EVENT = "VIDEO_EDITED_EVENT";
export const VideoEditedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(VIDEO_EDITED_EVENT),
  version: z.literal(1),
  payload: VO.Video.pick({ id: true, title: true, date: true }),
});
export type VideoEditedEventType = z.infer<typeof VideoEditedEvent>;
