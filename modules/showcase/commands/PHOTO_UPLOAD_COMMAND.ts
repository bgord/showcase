import * as bg from "@bgord/bun";
import * as v from "valibot";

// Stryker disable all
export const PHOTO_UPLOAD_COMMAND = "PHOTO_UPLOAD_COMMAND";
// Stryker restore all

export const PhotoUploadCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(PHOTO_UPLOAD_COMMAND),
  payload: v.object({ absoluteFilePath: v.pipe(v.string(), v.minLength(1)) }),
});

export type PhotoUploadCommandType = v.InferOutput<typeof PhotoUploadCommand>;
