import * as v from "valibot";

export const AudioTitleError = {
  Type: "audio.title.type",
  Empty: "audio.title.empty",
  TooLong: "audio.title.too.long",
};

export const AudioTitle = v.pipe(
  v.string(AudioTitleError.Type),
  v.minLength(1, AudioTitleError.Empty),
  v.maxLength(128, AudioTitleError.TooLong),
  // Stryker disable next-line StringLiteral
  v.brand("AudioTitle"),
);

export type AudioTitleType = v.InferOutput<typeof AudioTitle>;
