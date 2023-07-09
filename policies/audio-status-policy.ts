import * as bg from "@bgord/node";
import * as VO from "../value-objects";

class InvalidAudioStatus extends Error {
  constructor(config: AudioStatusConfigType) {
    super();
    Object.setPrototypeOf(this, InvalidAudioStatus.prototype);
    this.message = `Invalid Audio status: ${config.current}`;
  }
}
type AudioStatusConfigType = {
  current: VO.AudioStatusType;
  expected: VO.AudioStatusEnum[];
};

class AudioStatusFactory extends bg.Policy<AudioStatusConfigType> {
  async fails(config: AudioStatusConfigType) {
    return !config.expected.includes(config.current);
  }

  error = InvalidAudioStatus;

  async perform(config: AudioStatusConfigType) {
    if (await this.fails(config)) {
      throw new this.error(config);
    }
  }

  message = "audio.status.error";
}

export const AudioStatus = new AudioStatusFactory();
