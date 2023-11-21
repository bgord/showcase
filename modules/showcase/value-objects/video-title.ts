import { z } from "zod";

import { VIDEO_TITLE_MAX_LENGTH } from "./video-title-max-length";

export const VideoTitle = z.string().trim().min(1).max(VIDEO_TITLE_MAX_LENGTH);
