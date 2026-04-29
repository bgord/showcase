import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Showcase from "+showcase";

// Stryker disable all
export const VIDEO_UPLOAD_COMMAND = "VIDEO_UPLOAD_COMMAND";
// Stryker restore all

export const VideoUploadCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(VIDEO_UPLOAD_COMMAND),
  payload: v.object({
    id: Showcase.VO.ResourceId,
    absoluteFilePath: v.pipe(v.string(), v.minLength(1)),
    title: Showcase.VO.Title,
    date: tools.DayIsoId,
  }),
});

export type VideoUploadCommandType = v.InferOutput<typeof VideoUploadCommand>;
