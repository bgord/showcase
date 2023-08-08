import * as bg from "@bgord/node";
import { z } from "zod";

export const NewsletterSignupEmail = bg.Schema.EmailTo;
export type NewsletterSignupEmailType = z.infer<typeof NewsletterSignupEmail>;
