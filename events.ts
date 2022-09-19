import * as bg from "@bgord/node";
import * as fs from "fs/promises";
import { z } from "zod";
import Emittery from "emittery";

import * as VO from "./value-objects";

export const PHOTO_UPLOADED_EVENT = "PHOTO_UPLOADED_EVENT";
export const PhotoUploadedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(PHOTO_UPLOADED_EVENT),
    version: z.literal(1),
    payload: VO.Photo,
  })
);
export type PhotoUploadedEventType = z.infer<typeof PhotoUploadedEvent>;

Emittery.isDebugEnabled = true;

export const emittery = new Emittery<{
  PHOTO_UPLOADED_EVENT: PhotoUploadedEventType;
}>();

emittery.on(PHOTO_UPLOADED_EVENT, console.log);
