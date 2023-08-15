import { z } from "zod";

export const HistoryOperation = z.string().min(1);
