import * as v from "valibot";

export const PhotoTitleError = {
  Type: "photo.title.type",
  Empty: "photo.title.empty",
  TooLong: "photo.title.too.long",
};

export const PhotoTitle = v.pipe(
  v.string(PhotoTitleError.Type),
  v.minLength(1, PhotoTitleError.Empty),
  v.maxLength(128, PhotoTitleError.TooLong),
  // Stryker disable next-line StringLiteral
  v.brand("PhotoTitle"),
);

export type PhotoTitleType = v.InferOutput<typeof PhotoTitle>;
