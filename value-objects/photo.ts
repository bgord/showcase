import { z } from "zod";

import { PhotoCreatedAt } from "./photo-created-at";
import { PhotoId } from "./photo-id";
import { PhotoName } from "./photo-name";
import { PhotoPath } from "./photo-path";
import { PhotoTitle } from "./photo-title";

export const Photo = z
  .object({
    id: PhotoId,
    name: PhotoName,
    path: PhotoPath,
    createdAt: PhotoCreatedAt,
    title: PhotoTitle,
  })
  .brand<"photo">();

export type PhotoType = z.infer<typeof Photo>;
