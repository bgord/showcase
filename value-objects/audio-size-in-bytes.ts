import * as bg from "@bgord/node";
import { z } from "zod";

export const AudioSizeInBytes =
  bg.Schema.SizeInBytes.brand<"audio-size-in-bytes">();

export type AudioSizeInBytesType = z.infer<typeof AudioSizeInBytes>;
