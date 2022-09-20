import * as bg from "@bgord/node";
import { z } from "zod";

export const PhotoTitle = z.string().min(1).max(140).brand<"photo-title">();

export type PhotoTitleType = z.infer<typeof PhotoTitle>;
