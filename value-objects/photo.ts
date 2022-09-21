import { z } from "zod";

import { PhotoCreatedAt } from "./photo-created-at";
import { PhotoHeight } from "./photo-height";
import { PhotoId } from "./photo-id";
import { PhotoName } from "./photo-name";
import { PhotoOriginalSizeInBytes } from "./photo-original-size-in-bytes";
import { PhotoPath } from "./photo-path";
import { PhotoStatus } from "./photo-status";
import { PhotoTitle } from "./photo-title";
import { PhotoWidth } from "./photo-width";

export const Photo = z
  .object({
    createdAt: PhotoCreatedAt,
    originalHeight: PhotoHeight,
    id: PhotoId,
    name: PhotoName,
    originalSizeInBytes: PhotoOriginalSizeInBytes,
    path: PhotoPath,
    status: PhotoStatus,
    title: PhotoTitle,
    originalWidth: PhotoWidth,
  })
  .brand<"photo">();

export type PhotoType = z.infer<typeof Photo>;
