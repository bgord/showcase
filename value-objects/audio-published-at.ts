import * as bg from "@bgord/node";
import { z } from "zod";

export const AudioPublishedAt =
  bg.Schema.Timestamp.brand<"audio-published-at">();

export type AudioPublishedAtType = z.infer<typeof AudioPublishedAt>;
