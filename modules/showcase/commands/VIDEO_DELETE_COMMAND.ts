import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import { ResourceId } from "../value-objects/resource-id";

// Stryker disable next-line StringLiteral
export const VIDEO_DELETE_COMMAND = "VIDEO_DELETE_COMMAND";

export const VideoDeleteCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(VIDEO_DELETE_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: ResourceId }),
});

export type VideoDeleteCommandType = v.InferOutput<typeof VideoDeleteCommand>;
