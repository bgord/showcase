import { z } from "zod";

import { PhotoDate } from "./photo-date";
import { PhotoHeight } from "./photo-height";
import { PhotoId } from "./photo-id";
import { PhotoLocation } from "./photo-location";
import { PhotoName } from "./photo-name";
import { PhotoPath } from "./photo-path";
import { PhotoSizeInBytes } from "./photo-size-in-bytes";
import { PhotoTitle } from "./photo-title";
import { PhotoWidth } from "./photo-width";
import { PhotoResourceId } from "./photo-resource-id";

export const Photo = z.object({
  date: PhotoDate,
  location: PhotoLocation,
  title: PhotoTitle,
  id: PhotoId,

  name: PhotoName,
  path: PhotoPath,
  height: PhotoHeight,
  width: PhotoWidth,
  sizeInBytes: PhotoSizeInBytes,

  thumbnailName: PhotoName,
  thumbnailPath: PhotoPath,

  resourceId: PhotoResourceId,
});

export type PhotoType = z.infer<typeof Photo>;
