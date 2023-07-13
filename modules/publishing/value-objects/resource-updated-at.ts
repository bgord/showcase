import * as bg from "@bgord/node";
import { z } from "zod";

export const ResourceUpdatedAt =
  bg.Schema.Timestamp.brand<"resource-updated-at">();
export type ResourceUpdatedAtType = z.infer<typeof ResourceUpdatedAt>;
