import * as bg from "@bgord/node";
import { z } from "zod";

export const PhotoPublishedAt =
  bg.Schema.Timestamp.brand<"photo-published-at">();

export type PhotoPublishedAtType = z.infer<typeof PhotoPublishedAt>;
