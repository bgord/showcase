/* eslint-ignore */
import { z } from "zod";

export enum MusicStatusEnum {
  "uploaded" = "uploaded",
  "prepared" = "prepared",
  "published" = "published",
  "unpublished" = "unpublished",
  "deleted" = "deleted",
}

export const MusicStatus = z
  .nativeEnum(MusicStatusEnum)
  .default(MusicStatusEnum.uploaded);

export type MusicStatusType = z.infer<typeof MusicStatus>;
