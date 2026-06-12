import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import { ResourceId } from "../value-objects/resource-id";

// Stryker disable next-line StringLiteral
export const PHOTO_DELETE_COMMAND = "PHOTO_DELETE_COMMAND";

export const PhotoDeleteCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(PHOTO_DELETE_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: ResourceId }),
});

export type PhotoDeleteCommandType = v.InferOutput<typeof PhotoDeleteCommand>;
