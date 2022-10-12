import * as bg from "@bgord/node";
import { z } from "zod";

export const MusicPath = bg.Schema.Path.brand<"music-path">();

export type MusicPathType = z.infer<typeof MusicPath>;
