import * as bg from "@bgord/bun";
import { VideoStatusEnum } from "../value-objects/video-status-enum";

class VideoIsCreatedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, VideoIsCreatedError.prototype);
  }
}

type VideoIsCreatedConfigType = { current: VideoStatusEnum };

class VideoIsCreatedFactory extends bg.Invariant<VideoIsCreatedConfigType> {
  passes(config: VideoIsCreatedConfigType) {
    return config.current === VideoStatusEnum.created;
  }

  // Stryker disable next-line StringLiteral
  message = "video.is.created";
  error = VideoIsCreatedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const VideoIsCreated = new VideoIsCreatedFactory();
