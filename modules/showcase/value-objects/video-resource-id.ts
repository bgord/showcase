import * as bg from "@bgord/node";
import { z } from "zod";

export const VideoResourceId = bg.Schema.UUID;

export type VideoResourceIdType = z.infer<typeof VideoResourceId>;
