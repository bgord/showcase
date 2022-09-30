import { z } from "zod";

import { PhotoDate } from "./photo-date";
import { PhotoHeight } from "./photo-height";
import { PhotoId } from "./photo-id";
import { PhotoLocation } from "./photo-location";
import { PhotoName } from "./photo-name";
import { PhotoPath } from "./photo-path";
import { PhotoPublishedAt } from "./photo-published-at";
import { PhotoSizeInBytes } from "./photo-size-in-bytes";
import { PhotoStatus } from "./photo-status";
import { PhotoTitle } from "./photo-title";
import { PhotoUploadedAt } from "./photo-uploaded-at";
import { PhotoWidth } from "./photo-width";
import { PhotoSpotlight } from "./photo-spotlight";

export const Photo = z
  .object({
    date: PhotoDate,
    height: PhotoHeight.optional(),
    id: PhotoId,
    location: PhotoLocation,
    name: PhotoName.optional(),
    path: PhotoPath.optional(),
    publishedAt: PhotoPublishedAt.optional(),
    sizeInBytes: PhotoSizeInBytes.optional(),
    spotlight: PhotoSpotlight,
    status: PhotoStatus,
    title: PhotoTitle,
    uploadedAt: PhotoUploadedAt,
    width: PhotoWidth.optional(),

    originalHeight: PhotoHeight,
    originalName: PhotoName,
    originalPath: PhotoPath,
    originalSizeInBytes: PhotoSizeInBytes,
    originalWidth: PhotoWidth,
  })
  .brand<"photo">();

export type PhotoType = z.infer<typeof Photo>;
