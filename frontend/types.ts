import type { AsyncReturnType } from "@bgord/node";
import type {
  AudioRepository,
  PhotoRepository,
} from "../modules/showcase/repositories";

export type PhotoType = AsyncReturnType<typeof PhotoRepository["list"]>[0];

export type AudioType = AsyncReturnType<typeof AudioRepository["list"]>[0];

export { ResourceStatusEnum } from "../modules/publishing/value-objects/resource-status-enum";

export type ResourceType = AudioType["Resource"];

// Constants ======

export * from "../modules/showcase/services/audio-file-constants";
export * from "../modules/showcase/services/photo-file-constants";
export * from "../modules/showcase/value-objects/audio-title-max-length";
export * from "../modules/showcase/value-objects/photo-location-max-length";
export * from "../modules/showcase/value-objects/photo-title-max-length";
