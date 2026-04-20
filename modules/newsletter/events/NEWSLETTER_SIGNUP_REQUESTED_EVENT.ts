import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

const NEWSLETTER_SIGNUP_REQUESTED_EVENT = "NEWSLETTER_SIGNUP_REQUESTED_EVENT";

export const NewsletterSignupRequestedEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGNUP_REQUESTED_EVENT),
  payload: v.object({
    id: VO.NewsletterSignupId,
    email: VO.NewsletterSignupEmail,
    createdAt: VO.NewsletterSignupCreatedAt,
    status: v.enum(VO.NewsletterSignupStatusEnum),
    requestToken: VO.NewsletterSignupRequestToken,
    updatedAt: VO.NewsletterSignupUpdatedAt,
  }),
});

export type NewsletterSignupRequestedEventType = v.InferOutput<typeof NewsletterSignupRequestedEvent>;
