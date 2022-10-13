import { z } from "zod";

import { AudioDate } from "./audio-date";
import { AudioId } from "./audio-id";
import { AudioName } from "./audio-name";
import { AudioPath } from "./audio-path";
import { AudioPublishedAt } from "./audio-published-at";
import { AudioSizeInBytes } from "./audio-size-in-bytes";
import { AudioStatus } from "./audio-status";
import { AudioTitle } from "./audio-title";
import { AudioUploadedAt } from "./audio-uploaded-at";

export const Audio = z
  .object({
    date: AudioDate,
    id: AudioId,
    name: AudioName.optional(),
    path: AudioPath.optional(),
    publishedAt: AudioPublishedAt.optional(),
    sizeInBytes: AudioSizeInBytes.optional(),
    status: AudioStatus,
    title: AudioTitle,
    uploadedAt: AudioUploadedAt,

    originalName: AudioName,
    originalPath: AudioPath,
    originalSizeInBytes: AudioSizeInBytes,
  })
  .brand<"audio">();

export type AudioType = z.infer<typeof Audio>;
