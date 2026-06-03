import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

export const NEWSLETTER_SIGN_UP_UNSUBSCRIBED_EVENT = "NEWSLETTER_SIGN_UP_UNSUBSCRIBED_EVENT";

export const NewsletterSignUpUnsubscribedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGN_UP_UNSUBSCRIBED_EVENT),
  payload: v.object({ id: VO.NewsletterSignUpId }),
});

export type NewsletterSignUpUnsubscribedEventType = v.InferOutput<typeof NewsletterSignUpUnsubscribedEvent>;
