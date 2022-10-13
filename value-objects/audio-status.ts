/* eslint-ignore */
import { z } from "zod";

export enum AudioStatusEnum {
  "uploaded" = "uploaded",
  "prepared" = "prepared",
  "published" = "published",
  "unpublished" = "unpublished",
  "deleted" = "deleted",
}

export const AudioStatus = z
  .nativeEnum(AudioStatusEnum)
  .default(AudioStatusEnum.uploaded);

export type AudioStatusType = z.infer<typeof AudioStatus>;
