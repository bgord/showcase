import * as bg from "@bgord/node";
import { z } from "zod";

export const MusicPublishedAt =
  bg.Schema.Timestamp.brand<"music-published-at">();

export type MusicPublishedAtType = z.infer<typeof MusicPublishedAt>;
