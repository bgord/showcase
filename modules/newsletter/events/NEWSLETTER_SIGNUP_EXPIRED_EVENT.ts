import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

export const NEWSLETTER_SIGNUP_EXPIRED_EVENT = "NEWSLETTER_SIGNUP_EXPIRED_EVENT";

export const NewsletterSignupExpiredEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGNUP_EXPIRED_EVENT),
  payload: v.object({ id: VO.NewsletterSignupId }),
});

export type NewsletterSignupExpiredEventType = v.InferOutput<typeof NewsletterSignupExpiredEvent>;
