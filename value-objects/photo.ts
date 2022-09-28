import { z } from "zod";

import { PhotoDate } from "./photo-date";
import { PhotoHeight } from "./photo-height";
import { PhotoId } from "./photo-id";
import { PhotoName } from "./photo-name";
import { PhotoSizeInBytes } from "./photo-size-in-bytes";
import { PhotoPath } from "./photo-path";
import { PhotoStatus } from "./photo-status";
import { PhotoTitle } from "./photo-title";
import { PhotoWidth } from "./photo-width";
import { PhotoUploadedAt } from "./photo-uploaded-at";
import { PhotoPublishedAt } from "./photo-published-at";

export const Photo = z
  .object({
    date: PhotoDate,
    height: PhotoHeight.optional(),
    id: PhotoId,
    name: PhotoName.optional(),
    path: PhotoPath.optional(),
    publishedAt: PhotoPublishedAt.optional(),
    sizeInBytes: PhotoSizeInBytes.optional(),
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
