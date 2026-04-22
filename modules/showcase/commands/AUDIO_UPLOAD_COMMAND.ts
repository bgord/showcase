import * as bg from "@bgord/bun";
import * as Publishing from "+publishing";
import * as Showcase from "+showcase";
import * as tools from "@bgord/tools";
import * as v from "valibot";

// Stryker disable all
export const AUDIO_UPLOAD_COMMAND = "AUDIO_UPLOAD_COMMAND";
// Stryker restore all

export const AudioUploadCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(AUDIO_UPLOAD_COMMAND),
  payload: v.object({
    id: Publishing.VO.ResourceId,
    absoluteFilePath: v.pipe(v.string(), v.minLength(1)),
    title: Showcase.VO.Title,
    date: tools.DayIsoId,
  }),
});

export type AudioUploadCommandType = v.InferOutput<typeof AudioUploadCommand>;
