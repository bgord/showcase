import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

export const NEWSLETTER_SIGN_UP_EXPIRED_EVENT = "NEWSLETTER_SIGN_UP_EXPIRED_EVENT";

export const NewsletterSignUpExpiredEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGN_UP_EXPIRED_EVENT),
  payload: v.object({ id: VO.NewsletterSignUpId }),
});

export type NewsletterSignUpExpiredEventType = v.InferOutput<typeof NewsletterSignUpExpiredEvent>;
