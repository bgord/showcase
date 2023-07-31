import * as bg from "@bgord/node";
import { z } from "zod";

export const VideoPath = bg.Schema.Path;
export type VideoPathType = z.infer<typeof VideoPath>;
