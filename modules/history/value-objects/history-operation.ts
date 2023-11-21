import { z } from "zod";

export const HistoryOperation = z.string().trim().min(1);
