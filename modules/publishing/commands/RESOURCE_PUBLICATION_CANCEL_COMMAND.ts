import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+publishing/value-objects";

// Stryker disable next-line StringLiteral
export const RESOURCE_PUBLICATION_CANCEL_COMMAND = "RESOURCE_PUBLICATION_CANCEL_COMMAND";

export const ResourcePublicationCancelCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(RESOURCE_PUBLICATION_CANCEL_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: VO.ResourceId }),
});

export type ResourcePublicationCancelCommandType = v.InferOutput<typeof ResourcePublicationCancelCommand>;
