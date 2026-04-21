import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+publishing/value-objects";

export const RESOURCE_REPUBLISH_COMMAND = "RESOURCE_REPUBLISH_COMMAND";

export const ResourceRepublishCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(RESOURCE_REPUBLISH_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: VO.ResourceId }),
});

export type ResourceRepublishCommandType = v.InferOutput<typeof ResourceRepublishCommand>;
