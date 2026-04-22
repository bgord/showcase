import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Publishing from "+publishing";
import * as v from "valibot";

// Stryker disable all
export const VIDEO_DELETE_COMMAND = "VIDEO_DELETE_COMMAND";
// Stryker restore all

export const VideoDeleteCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(VIDEO_DELETE_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: Publishing.VO.ResourceId }),
});

export type VideoDeleteCommandType = v.InferOutput<typeof VideoDeleteCommand>;
