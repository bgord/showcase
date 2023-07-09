import * as bg from "@bgord/node";
import * as VO from "../value-objects";

class InvalidAudioStatusTransition extends Error {
  constructor(config: AudioStatusTransitionConfigType) {
    super();
    Object.setPrototypeOf(this, InvalidAudioStatusTransition.prototype);
    this.message = `Invalid Audio status transition: from ${config.from} to ${config.to}`;
  }
}
type AudioStatusTransitionConfigType = {
  from: VO.AudioStatusType;
  to: VO.AudioStatusType;
};

class AudioStatusTransitionFactory extends bg.Policy<AudioStatusTransitionConfigType> {
  async fails(config: AudioStatusTransitionConfigType) {
    const status = VO.AudioStatusEnum;

    const transitions: Record<VO.AudioStatusType, VO.AudioStatusType[]> = {
      [status.uploaded]: [status.published, status.deleted],
      [status.published]: [status.unpublished],
      [status.unpublished]: [status.published, status.deleted],
      [status.deleted]: [],
    };

    return !transitions[config.from].includes(config.to);
  }

  error = InvalidAudioStatusTransition;

  async perform(config: AudioStatusTransitionConfigType) {
    if (await this.fails(config)) {
      throw new this.error(config);
    }
  }

  message = "audio.transition.error";
}

export const AudioStatusTransition = new AudioStatusTransitionFactory();
