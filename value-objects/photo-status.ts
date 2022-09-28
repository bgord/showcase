/* eslint-ignore */
import { z } from "zod";

export enum PhotoStatusEnum {
  "uploaded" = "uploaded",
  "prepared" = "prepared",
  "published" = "published",
  "unpublished" = "unpublished",
  "deleted" = "deleted",
}

export const PhotoStatus = z
  .nativeEnum(PhotoStatusEnum)
  .default(PhotoStatusEnum.uploaded);

export type PhotoStatusType = z.infer<typeof PhotoStatus>;
