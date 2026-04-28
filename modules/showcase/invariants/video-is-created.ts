import * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

class VideoIsCreatedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, VideoIsCreatedError.prototype);
  }
}

type VideoIsCreatedConfigType = { current: Showcase.VO.VideoStatusEnum };

class VideoIsCreatedFactory extends bg.Invariant<VideoIsCreatedConfigType> {
  passes(config: VideoIsCreatedConfigType) {
    return config.current === Showcase.VO.VideoStatusEnum.created;
  }

  // Stryker disable next-line StringLiteral
  message = "video.is.created";
  error = VideoIsCreatedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const VideoIsCreated = new VideoIsCreatedFactory();
