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

export const NEWSLETTER_SIGNUP_CONFIRMED = "NEWSLETTER_SIGNUP_CONFIRMED";
export const NewsletterSignupConfirmedEvent = bg.EventDraft.merge(
  z.object({
    name: z.literal(NEWSLETTER_SIGNUP_CONFIRMED),
    version: z.literal(1),
    payload: VO.NewsletterSignup.pick({ id: true, updatedAt: true }),
  })
);
export type NewsletterSignupConfirmedEventType = z.infer<
  typeof NewsletterSignupConfirmedEvent
>;
