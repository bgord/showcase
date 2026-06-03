import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

export const NEWSLETTER_SIGN_UP_CONFIRMED_EVENT = "NEWSLETTER_SIGN_UP_CONFIRMED_EVENT";

export const NewsletterSignUpConfirmedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGN_UP_CONFIRMED_EVENT),
  payload: v.object({ id: VO.NewsletterSignupId }),
});

export type NewsletterSignUpConfirmedEventType = v.InferOutput<typeof NewsletterSignUpConfirmedEvent>;
