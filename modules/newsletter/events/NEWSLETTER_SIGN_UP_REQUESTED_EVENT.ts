import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

export const NEWSLETTER_SIGN_UP_REQUESTED_EVENT = "NEWSLETTER_SIGN_UP_REQUESTED_EVENT";

export const NewsletterSignUpRequestedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGN_UP_REQUESTED_EVENT),
  payload: v.object({
    id: VO.NewsletterSignupId,
    email: VO.NewsletterSignupEmail,
    createdAt: tools.TimestampValue,
    requestToken: VO.NewsletterSignupRequestToken,
  }),
});

export type NewsletterSignUpRequestedEventType = v.InferOutput<typeof NewsletterSignUpRequestedEvent>;
