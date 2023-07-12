import * as bg from "@bgord/node";
import { z } from "zod";

export const ResourceCreatedAt =
  bg.Schema.Timestamp.brand<"resource-created-at">();
export type ResourceCreatedAtType = z.infer<typeof ResourceCreatedAt>;
