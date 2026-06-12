import * as bg from "@bgord/bun";
import { AudioStatusEnum } from "../value-objects/audio-status-enum";

class AudioIsCreatedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, AudioIsCreatedError.prototype);
  }
}

type AudioIsCreatedConfigType = { current: AudioStatusEnum };

class AudioIsCreatedFactory extends bg.Invariant<AudioIsCreatedConfigType> {
  passes(config: AudioIsCreatedConfigType) {
    return config.current === AudioStatusEnum.created;
  }

  // Stryker disable next-line StringLiteral
  message = "audio.is.created";
  error = AudioIsCreatedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const AudioIsCreated = new AudioIsCreatedFactory();
