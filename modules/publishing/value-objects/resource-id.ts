import * as bg from "@bgord/bun";
import * as v from "valibot";

// Stryker disable next-line StringLiteral
export const ResourceId = v.pipe(bg.UUID, v.brand("ResourceId"));

export type ResourceIdType = v.InferOutput<typeof ResourceId>;
