import * as v from "valibot";

export const LocationError = { Type: "location.type", Empty: "location.empty", TooLong: "location.too.long" };

export const Location = v.pipe(
  v.string(LocationError.Type),
  v.minLength(1, LocationError.Empty),
  v.maxLength(64, LocationError.TooLong),
  // Stryker disable next-line StringLiteral
  v.brand("Location"),
);

export type LocationType = v.InferOutput<typeof Location>;
