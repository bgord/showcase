import * as bg from "@bgord/node";

import * as VO from "../value-objects";

export class VideoEditError extends Error {
  constructor(_config: VideoEditConfigType) {
    super();
    Object.setPrototypeOf(this, VideoEditError.prototype);
  }
}

type VideoEditConfigType = {
  before: Pick<VO.VideoType, "title" | "date">;
  after: Pick<VO.VideoType, "title" | "date">;
};

class VideoEditFactory extends bg.Policy<VideoEditConfigType> {
  async fails(config: VideoEditConfigType) {
    return (
      config.before.title === config.after.title &&
      config.before.date === config.after.date
    );
  }

  error = VideoEditError;

  async perform(config: VideoEditConfigType) {
    if (await this.fails(config)) {
      throw new this.error(config);
    }
  }

  message = "video.edit.error";
}

export const VideoEdit = new VideoEditFactory();
