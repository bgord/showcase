import * as bg from "@bgord/bun";

class AudioIsCreatedError extends Error {}

type AudioIsCreatedConfigType = { audio: object | undefined };
type AudioIsCreatedPassedConfigType = { audio: object };

class AudioIsCreatedFactory extends bg.Invariant<AudioIsCreatedConfigType, AudioIsCreatedPassedConfigType> {
  passes(config: AudioIsCreatedConfigType) {
    return config.audio !== undefined;
  }

  message = "audio.is.created";
  error = AudioIsCreatedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const AudioIsCreated = new AudioIsCreatedFactory();
