import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import { ResourceId } from "../value-objects/resource-id";
import { Title } from "../value-objects/title";

// Stryker disable next-line StringLiteral
export const VIDEO_UPLOAD_COMMAND = "VIDEO_UPLOAD_COMMAND";

export const VideoUploadCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(VIDEO_UPLOAD_COMMAND),
  payload: v.object({
    id: ResourceId,
    absoluteFilePath: v.pipe(v.string(), v.minLength(1)),
    title: Title,
    date: tools.DayIsoId,
  }),
});

export type VideoUploadCommandType = v.InferOutput<typeof VideoUploadCommand>;
