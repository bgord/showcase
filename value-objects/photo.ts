import { z } from "zod";

import { PhotoCreatedAt } from "./photo-created-at";
import { PhotoHeight } from "./photo-height";
import { PhotoId } from "./photo-id";
import { PhotoName } from "./photo-name";
import { PhotoSizeInBytes } from "./photo-size-in-bytes";
import { PhotoPath } from "./photo-path";
import { PhotoStatus } from "./photo-status";
import { PhotoTitle } from "./photo-title";
import { PhotoWidth } from "./photo-width";

export const Photo = z
  .object({
    createdAt: PhotoCreatedAt,
    id: PhotoId,
    status: PhotoStatus,
    title: PhotoTitle,
    originalHeight: PhotoHeight,
    originalName: PhotoName,
    originalPath: PhotoPath,
    originalSizeInBytes: PhotoSizeInBytes,
    originalWidth: PhotoWidth,
  })
  .brand<"photo">();

export type PhotoType = z.infer<typeof Photo>;
