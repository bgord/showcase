import * as bg from "@bgord/node";
import { z } from "zod";

export const NewsletterSignupId = bg.Schema.UUID;
export type NewsletterSignupIdType = z.infer<typeof NewsletterSignupId>;
