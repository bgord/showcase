import * as bg from "@bgord/node";
import { z } from "zod";

export const MusicId = bg.Schema.UUID.brand<"music-id">();

export type MusicIdType = z.infer<typeof MusicId>;
