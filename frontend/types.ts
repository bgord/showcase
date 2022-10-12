import type { AsyncReturnType } from "@bgord/node";
import type { PhotoRepository } from "../repositories/photo-repository";

export enum PhotoStatusEnum {
  "uploaded" = "uploaded",
  "prepared" = "prepared",
  "published" = "published",
  "unpublished" = "unpublished",
}

export type PhotoType = AsyncReturnType<typeof PhotoRepository["list"]>[0];

export type MusicType = {
  date: string;
  title: string;
};
