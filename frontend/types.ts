import type { AsyncReturnType } from "@bgord/node";
import type {
  AudioRepository,
  PhotoRepository,
  VideoRepository,
} from "../modules/showcase/repositories";
import type { HistoryRepository } from "../modules/history/repositories";
import type { NewsletterSignupRepository } from "../modules/newsletter/repositories";

export type PhotoType = AsyncReturnType<
  (typeof PhotoRepository)["list"]
>[number];

export type AudioType = AsyncReturnType<
  (typeof AudioRepository)["list"]
>[number];

export type VideoType = AsyncReturnType<
  (typeof VideoRepository)["list"]
>[number];

export { ResourceStatusEnum } from "../modules/publishing/value-objects/resource-status-enum";

export type ResourceType = AudioType["Resource"];

export type HistoryType = AsyncReturnType<
  (typeof HistoryRepository)["pagedList"]
>["result"][number];
export type HistoryViewType = HistoryType & {
  payload: Record<string, unknown>;
};

export type NewsletterSignupType = AsyncReturnType<
  (typeof NewsletterSignupRepository)["list"]
>[number];
export { NewsletterSignupStatusEnum } from "../modules/newsletter/value-objects/newsletter-signup-status-enum";

export { TimestampFiltersEnum } from "../infra/timestamp-filters-enum";
export type { EmailType } from "@bgord/node/dist/schema";

// Constants ======

export * from "../modules/showcase/services/audio-file-constants";
export * from "../modules/showcase/services/photo-file-constants";
export * from "../modules/showcase/services/video-file-constants";
import { AUDIO_TITLE_MAX_LENGTH } from "../modules/showcase/value-objects/audio-title-max-length";
import { PHOTO_LOCATION_MAX_LENGTH } from "../modules/showcase/value-objects/photo-location-max-length";
import { PHOTO_TITLE_MAX_LENGTH } from "../modules/showcase/value-objects/photo-title-max-length";
import { VIDEO_TITLE_MAX_LENGTH } from "../modules/showcase/value-objects/video-title-max-length";

export type BuildMetaDataType = {
  ENV: string;
  BUILD_DATE: number;
  BUILD_VERSION?: string;
};

export const AudioTitleValidations = {
  min: 1,
  max: AUDIO_TITLE_MAX_LENGTH,
};

export const PhotoTitleValidations = {
  min: 1,
  max: PHOTO_TITLE_MAX_LENGTH,
};

export const PhotoLocationValidations = {
  min: 1,
  max: PHOTO_LOCATION_MAX_LENGTH,
};

export const VideoTitleValidations = {
  min: 1,
  max: VIDEO_TITLE_MAX_LENGTH,
};
