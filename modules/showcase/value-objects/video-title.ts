import * as v from "valibot";

export const VideoTitleError = {
  Type: "video.title.type",
  Empty: "video.title.empty",
  TooLong: "video.title.too.long",
};

export const VideoTitle = v.pipe(
  v.string(VideoTitleError.Type),
  v.minLength(1, VideoTitleError.Empty),
  v.maxLength(128, VideoTitleError.TooLong),
  // Stryker disable next-line StringLiteral
  v.brand("VideoTitle"),
);

export type VideoTitleType = v.InferOutput<typeof VideoTitle>;
