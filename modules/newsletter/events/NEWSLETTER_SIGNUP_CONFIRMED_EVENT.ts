import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

export const NEWSLETTER_SIGNUP_CONFIRMED_EVENT = "NEWSLETTER_SIGNUP_CONFIRMED_EVENT";

export const NewsletterSignupConfirmedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGNUP_CONFIRMED_EVENT),
  payload: v.object({ id: VO.NewsletterSignupId }),
});

export type NewsletterSignupConfirmedEventType = v.InferOutput<typeof NewsletterSignupConfirmedEvent>;
