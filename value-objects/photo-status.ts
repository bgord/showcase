/* eslint-ignore */
import * as bg from "@bgord/node";
import { z } from "zod";

export enum PhotoStatusEnum {
  "uploaded" = "uploaded",
}

export const PhotoStatus = z
  .nativeEnum(PhotoStatusEnum)
  .default(PhotoStatusEnum.uploaded);

export type PhotoStatusType = z.infer<typeof PhotoStatus>;
