import * as bg from "@bgord/node";
import { z } from "zod";

export const VideoId = bg.Schema.UUID;
export type VideoIdType = z.infer<typeof VideoId>;
