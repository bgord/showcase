import * as bg from "@bgord/bun";
import * as Publishing from "+publishing";
import * as v from "valibot";

// Stryker disable all
export const AUDIO_DELETE_COMMAND = "AUDIO_DELETE_COMMAND";
// Stryker restore all

export const AudioDeleteCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(AUDIO_DELETE_COMMAND),
  payload: v.object({ id: Publishing.VO.ResourceId }),
});

export type AudioDeleteCommandType = v.InferOutput<typeof AudioDeleteCommand>;
