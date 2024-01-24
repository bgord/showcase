import * as bg from "@bgord/node";
import { z } from "zod";

export const NewsletterSignupRequestToken = bg.Schema.UUID;
/** @public */
export type NewsletterSignupRequestTokenType = z.infer<
  typeof NewsletterSignupRequestToken
>;
