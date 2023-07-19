import type { AsyncReturnType } from "@bgord/node";
import type { PhotoRepository } from "../repositories/photo-repository";
import type { AudioRepository } from "../modules/showcase/repositories";

export type PhotoType = AsyncReturnType<typeof PhotoRepository["list"]>[0];

export type AudioType = AsyncReturnType<typeof AudioRepository["list"]>[0];

export { ResourceStatusEnum } from "../modules/publishing/value-objects/resource-status-enum";

export type ResourceType = AudioType["Resource"];

// ======

export * from "../modules/showcase/services/audio-file-constants";
