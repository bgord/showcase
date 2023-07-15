import type { AsyncReturnType } from "@bgord/node";
import type { PhotoRepository } from "../repositories/photo-repository";
import type { AudioRepository } from "../repositories/audio-repository";

export enum PhotoStatusEnum {
  "uploaded" = "uploaded",
  "published" = "published",
  "unpublished" = "unpublished",
  "deleted" = "deleted",
}

export type PhotoType = AsyncReturnType<typeof PhotoRepository["list"]>[0];

export type AudioType = AsyncReturnType<typeof AudioRepository["list"]>[0];

export enum AudioStatusEnum {
  "uploaded" = "uploaded",
  "published" = "published",
  "unpublished" = "unpublished",
  "deleted" = "deleted",
}

export type { ResourceType } from "../modules/publishing/value-objects";

export enum ResourceStatusEnum {
  draft = "draft",
  published = "published",
}
