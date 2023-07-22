import * as bg from "@bgord/node";

import * as VO from "../value-objects";

export class AudioEditError extends Error {
  constructor(_config: AudioEditConfigType) {
    super();
    Object.setPrototypeOf(this, AudioEditError.prototype);
  }
}

type AudioEditConfigType = {
  before: Pick<VO.AudioType, "title" | "date">;
  after: Pick<VO.AudioType, "title" | "date">;
};

class AudioEditFactory extends bg.Policy<AudioEditConfigType> {
  async fails(config: AudioEditConfigType) {
    return (
      config.before.title === config.after.title &&
      config.before.date === config.after.date
    );
  }

  error = AudioEditError;

  async perform(config: AudioEditConfigType) {
    if (await this.fails(config)) {
      throw new this.error(config);
    }
  }

  message = "audio.edit.error";
}

export const AudioEdit = new AudioEditFactory();
