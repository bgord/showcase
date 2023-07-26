import * as bg from "@bgord/node";
import { z } from "zod";

export const ResourceUpdatedAt = bg.Schema.Timestamp;
export type ResourceUpdatedAtType = z.infer<typeof ResourceUpdatedAt>;
