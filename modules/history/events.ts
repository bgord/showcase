import * as bg from "@bgord/node";
import { z } from "zod";

import * as VO from "./value-objects";

/** @public */
export const HISTORY_POPULATED_EVENT = "HISTORY_POPULATED_EVENT";
/** @public */
export const HistoryPopulatedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(HISTORY_POPULATED_EVENT),
    version: z.literal(1),
    payload: VO.History.pick({
      createdAt: true,
      operation: true,
      correlationId: true,
    }).merge(z.object({ payload: z.record(z.any()) })),
  }),
);
export type HistoryPopulatedEventType = z.infer<typeof HistoryPopulatedEvent>;

/** @public */
export const HISTORY_CLEARED_EVENT = "HISTORY_CLEARED_EVENT";
/** @public */
export const HistoryClearedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(HISTORY_CLEARED_EVENT),
    version: z.literal(1),
    payload: VO.History.pick({ correlationId: true }),
  }),
);
export type HistoryClearedEventType = z.infer<typeof HistoryClearedEvent>;
