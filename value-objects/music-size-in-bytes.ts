import * as bg from "@bgord/node";
import { z } from "zod";

export const MusicSizeInBytes =
  bg.Schema.SizeInBytes.brand<"music-size-in-bytes">();

export type MusicSizeInBytesType = z.infer<typeof MusicSizeInBytes>;
