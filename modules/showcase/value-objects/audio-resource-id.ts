import * as bg from "@bgord/node";
import { z } from "zod";

export const AudioResourceId = bg.Schema.UUID;

export type AudioResourceIdType = z.infer<typeof AudioResourceId>;
