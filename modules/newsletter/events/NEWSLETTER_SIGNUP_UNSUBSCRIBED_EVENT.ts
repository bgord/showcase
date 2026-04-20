import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

export const NEWSLETTER_SIGNUP_UNSUBSCRIBED_EVENT = "NEWSLETTER_SIGNUP_UNSUBSCRIBED_EVENT";

export const NewsletterSignupUnsubscribedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGNUP_UNSUBSCRIBED_EVENT),
  payload: v.object({ id: VO.NewsletterSignupId }),
});

export type NewsletterSignupUnsubscribedEventType = v.InferOutput<typeof NewsletterSignupUnsubscribedEvent>;
