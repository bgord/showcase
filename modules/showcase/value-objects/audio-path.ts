import * as bg from "@bgord/node";
import { z } from "zod";

export const AudioPath = bg.Schema.Path.brand<"audio-path">();

export type AudioPathType = z.infer<typeof AudioPath>;
