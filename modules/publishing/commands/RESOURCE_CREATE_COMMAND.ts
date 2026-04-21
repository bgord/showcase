import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+publishing/value-objects";

export const RESOURCE_CREATE_COMMAND = "RESOURCE_CREATE_COMMAND";

export const ResourceCreateCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(RESOURCE_CREATE_COMMAND),
  payload: v.object({ id: VO.ResourceId, kind: v.enum(VO.ResourceKindEnum) }),
});

export type ResourceCreateCommandType = v.InferOutput<typeof ResourceCreateCommand>;
