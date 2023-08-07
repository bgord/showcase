import * as bg from "@bgord/node";
import { z } from "zod";

import * as VO from "./value-objects";

export const NEWSLETTER_SIGNUP_REQUESTED = "NEWSLETTER_SIGNUP_REQUESTED";
export const NewsletterSignupRequestedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(NEWSLETTER_SIGNUP_REQUESTED),
    version: z.literal(1),
    payload: VO.NewsletterSignup,
  })
);
export type NewsletterSignupRequestedEventType = z.infer<
  typeof NewsletterSignupRequestedEvent
>;
