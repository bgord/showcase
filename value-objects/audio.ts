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
import { AudioResourceId } from "./audio-resource-id";

export const Audio = z
  .object({
    date: AudioDate,
    id: AudioId,
    name: AudioName,
    path: AudioPath,
    publishedAt: AudioPublishedAt.optional(),
    sizeInBytes: AudioSizeInBytes,
    status: AudioStatus,
    title: AudioTitle,
    uploadedAt: AudioUploadedAt,
    resourceId: AudioResourceId,
  })
  .brand<"audio">();

export type AudioType = z.infer<typeof Audio>;
