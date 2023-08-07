import * as bg from "@bgord/node";
import { z } from "zod";

export const NewsletterSignupCreatedAt = bg.Schema.Timestamp;
export type NewsletterSignupCreatedAtType = z.infer<
  typeof NewsletterSignupCreatedAt
>;
