import type { AsyncReturnType } from "@bgord/node";
import type { PhotoRepository } from "../repositories/photo-repository";

export enum PhotoStatusEnum {
  "uploaded" = "uploaded",
  "prepared" = "prepared",
  "published" = "published",
}

export type PhotoType = AsyncReturnType<typeof PhotoRepository["list"]>[0];
