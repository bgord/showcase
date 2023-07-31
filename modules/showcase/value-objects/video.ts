import { z } from "zod";

import { VideoDate } from "./video-date";
import { VideoId } from "./video-id";
import { VideoName } from "./video-name";
import { VideoPath } from "./video-path";
import { VideoSizeInBytes } from "./video-size-in-bytes";
import { VideoTitle } from "./video-title";
import { VideoResourceId } from "./video-resource-id";

export const Video = z.object({
  date: VideoDate,
  id: VideoId,
  name: VideoName,
  path: VideoPath,
  sizeInBytes: VideoSizeInBytes,
  title: VideoTitle,
  resourceId: VideoResourceId,
});

export type VideoType = z.infer<typeof Video>;
