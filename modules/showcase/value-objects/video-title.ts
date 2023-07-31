import { z } from "zod";

import { VIDEO_TITLE_MAX_LENGTH } from "./video-title-max-length";

export const VideoTitle = z.string().min(1).max(VIDEO_TITLE_MAX_LENGTH);
export type VideoTitleType = z.infer<typeof VideoTitle>;
