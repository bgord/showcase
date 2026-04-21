import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+publishing/value-objects";

export const RESOURCE_DELETE_COMMAND = "RESOURCE_DELETE_COMMAND";

export const ResourceDeleteCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(RESOURCE_DELETE_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: VO.ResourceId, kind: v.enum(VO.ResourceKindEnum) }),
});

export type ResourceDeleteCommandType = v.InferOutput<typeof ResourceDeleteCommand>;
