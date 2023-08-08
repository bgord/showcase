import * as bg from "@bgord/node";
import { z } from "zod";

export const NewsletterSignupUpdatedAt = bg.Schema.Timestamp;
export type NewsletterSignupUpdatedAtType = z.infer<
  typeof NewsletterSignupUpdatedAt
>;
