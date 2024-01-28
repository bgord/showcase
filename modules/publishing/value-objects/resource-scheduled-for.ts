import z from "zod";
import * as bg from "@bgord/node";

export const ResourceScheduledFor = bg.Schema.Timestamp;
/** @public */
export type ResourceScheduledForType = z.infer<typeof ResourceScheduledFor>;
