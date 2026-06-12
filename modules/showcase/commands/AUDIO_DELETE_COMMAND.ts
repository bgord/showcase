import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import { ResourceId } from "../value-objects/resource-id";

// Stryker disable next-line StringLiteral
export const AUDIO_DELETE_COMMAND = "AUDIO_DELETE_COMMAND";

export const AudioDeleteCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(AUDIO_DELETE_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: ResourceId }),
});

export type AudioDeleteCommandType = v.InferOutput<typeof AudioDeleteCommand>;
