import * as bg from "@bgord/node";
import { z } from "zod";

export const HistoryCorrelationId = bg.Schema.UUID;
export type HistoryCorrelationIdType = z.infer<typeof HistoryCorrelationId>;
