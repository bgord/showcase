import * as bg from "@bgord/node";
import { z } from "zod";

export const VideoSizeInBytes = bg.Schema.SizeInBytes;

export type VideoSizeInBytesType = z.infer<typeof VideoSizeInBytes>;
