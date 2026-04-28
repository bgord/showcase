import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Publishing from "+publishing";
import * as Showcase from "+showcase";

// Stryker disable all
export const PHOTO_UPLOAD_COMMAND = "PHOTO_UPLOAD_COMMAND";
// Stryker restore all

export const PhotoUploadCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(PHOTO_UPLOAD_COMMAND),
  payload: v.object({
    id: Publishing.VO.ResourceId,
    absoluteFilePath: v.pipe(v.string(), v.minLength(1)),
    title: Showcase.VO.Title,
    location: Showcase.VO.Location,
    date: tools.DayIsoId,
  }),
});

export type PhotoUploadCommandType = v.InferOutput<typeof PhotoUploadCommand>;
