import * as bg from "@bgord/node";
import { z } from "zod";

export const ResourceScheduledFor = bg.Schema.Timestamp;
/** @public */
export type ResourceScheduledForType = z.infer<typeof ResourceScheduledFor>;
