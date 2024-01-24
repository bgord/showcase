import * as bg from "@bgord/node";
import { z } from "zod";

export const ResourceId = bg.Schema.UUID;
/** @public */
export type ResourceIdType = z.infer<typeof ResourceId>;
