import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+publishing/value-objects";

// Stryker disable next-line StringLiteral
export const RESOURCE_UNPUBLISH_COMMAND = "RESOURCE_UNPUBLISH_COMMAND";

export const ResourceUnpublishCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(RESOURCE_UNPUBLISH_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: VO.ResourceId }),
});

export type ResourceUnpublishCommandType = v.InferOutput<typeof ResourceUnpublishCommand>;
