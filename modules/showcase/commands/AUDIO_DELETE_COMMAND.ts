import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Showcase from "+showcase";

// Stryker disable all
export const AUDIO_DELETE_COMMAND = "AUDIO_DELETE_COMMAND";
// Stryker restore all

export const AudioDeleteCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(AUDIO_DELETE_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: Showcase.VO.ResourceId }),
});

export type AudioDeleteCommandType = v.InferOutput<typeof AudioDeleteCommand>;
