import * as bg from "@bgord/node";
import { z } from "zod";

export const VideoName = bg.Schema.UploadedFile.shape.originalFilename;

export type VideoNameType = z.infer<typeof VideoName>;
