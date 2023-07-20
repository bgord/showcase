import * as bg from "@bgord/node";
import { z } from "zod";

export const AudioId = bg.Schema.UUID;
export type AudioIdType = z.infer<typeof AudioId>;
