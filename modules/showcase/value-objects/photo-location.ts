import * as v from "valibot";

export const PhotoLocationError = {
  Type: "photo.location.type",
  Empty: "photo.location.empty",
  TooLong: "photo.location.too.long",
};

export const PhotoLocation = v.pipe(
  v.string(PhotoLocationError.Type),
  v.minLength(1, PhotoLocationError.Empty),
  v.maxLength(64, PhotoLocationError.TooLong),
  // Stryker disable next-line StringLiteral
  v.brand("PhotoLocation"),
);

export type PhotoLocationType = v.InferOutput<typeof PhotoLocation>;
