import * as bg from "@bgord/node";
import { z } from "zod";

export const AudioId = bg.Schema.UUID.brand<"audio-id">();

export type AudioIdType = z.infer<typeof AudioId>;
