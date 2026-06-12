import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import { ResourceId } from "../value-objects/resource-id";
import { Title } from "../value-objects/title";

// Stryker disable next-line StringLiteral
export const AUDIO_UPLOAD_COMMAND = "AUDIO_UPLOAD_COMMAND";

export const AudioUploadCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(AUDIO_UPLOAD_COMMAND),
  payload: v.object({
    id: ResourceId,
    absoluteFilePath: v.pipe(v.string(), v.minLength(1)),
    title: Title,
    date: tools.DayIsoId,
  }),
});

export type AudioUploadCommandType = v.InferOutput<typeof AudioUploadCommand>;
