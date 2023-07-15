import * as bg from "@bgord/node";
import { z } from "zod";

export const PhotoResourceId = bg.Schema.UUID;

export type PhotoResourceIdType = z.infer<typeof PhotoResourceId>;
