import * as bg from "@bgord/bun";

class VideoIsCreatedError extends Error {}

type VideoIsCreatedConfigType = { video: object | undefined };
type VideoIsCreatedPassedConfigType = { video: object };

class VideoIsCreatedFactory extends bg.Invariant<VideoIsCreatedConfigType, VideoIsCreatedPassedConfigType> {
  passes(config: VideoIsCreatedConfigType) {
    return config.video !== undefined;
  }

  // Stryker disable next-line StringLiteral
  message = "video.is.created";
  error = VideoIsCreatedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const VideoIsCreated = new VideoIsCreatedFactory();
