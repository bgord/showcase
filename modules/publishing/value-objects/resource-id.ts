import * as bg from "@bgord/node";
import { z } from "zod";

export const ResourceId = bg.Schema.UUID;
export type ResourceIdType = z.infer<typeof ResourceId>;
