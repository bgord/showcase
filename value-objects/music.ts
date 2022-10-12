import { z } from "zod";

import { MusicDate } from "./music-date";
import { MusicId } from "./music-id";
import { MusicName } from "./music-name";
import { MusicPath } from "./music-path";
import { MusicPublishedAt } from "./music-published-at";
import { MusicSizeInBytes } from "./music-size-in-bytes";
import { MusicStatus } from "./music-status";
import { MusicTitle } from "./music-title";
import { MusicUploadedAt } from "./music-uploaded-at";

export const Music = z
  .object({
    date: MusicDate,
    id: MusicId,
    name: MusicName.optional(),
    path: MusicPath.optional(),
    publishedAt: MusicPublishedAt.optional(),
    sizeInBytes: MusicSizeInBytes.optional(),
    status: MusicStatus,
    title: MusicTitle,
    uploadedAt: MusicUploadedAt,

    originalName: MusicName,
    originalPath: MusicPath,
    originalSizeInBytes: MusicSizeInBytes,
  })
  .brand<"music">();

export type MusicType = z.infer<typeof Music>;
