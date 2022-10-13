import type { AsyncReturnType } from "@bgord/node";
import type { PhotoRepository } from "../repositories/photo-repository";
import type { MusicRepository } from "../repositories/music-repository";

export enum PhotoStatusEnum {
  "uploaded" = "uploaded",
  "prepared" = "prepared",
  "published" = "published",
  "unpublished" = "unpublished",
}

export type PhotoType = AsyncReturnType<typeof PhotoRepository["list"]>[0];

export type MusicType = AsyncReturnType<typeof MusicRepository["list"]>[0];

export enum MusicStatusEnum {
  "uploaded" = "uploaded",
  "prepared" = "prepared",
  "published" = "published",
  "unpublished" = "unpublished",
  "deleted" = "deleted",
}
