import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Publishing from "+publishing";
import * as v from "valibot";

// Stryker disable all
export const PHOTO_DELETE_COMMAND = "PHOTO_DELETE_COMMAND";
// Stryker restore all

export const PhotoDeleteCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(PHOTO_DELETE_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: Publishing.VO.ResourceId }),
});

export type PhotoDeleteCommandType = v.InferOutput<typeof PhotoDeleteCommand>;
