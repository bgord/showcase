import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+publishing/value-objects";

// Stryker disable next-line StringLiteral
export const RESOURCE_PUBLISH_COMMAND = "RESOURCE_PUBLISH_COMMAND";

export const ResourcePublishCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(RESOURCE_PUBLISH_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: VO.ResourceId }),
});

export type ResourcePublishCommandType = v.InferOutput<typeof ResourcePublishCommand>;
