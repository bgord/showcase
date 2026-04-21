import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

export const NEWSLETTER_SIGNUP_CONFIRMATION_RESENT_EVENT = "NEWSLETTER_SIGNUP_CONFIRMATION_RESENT_EVENT";

export const NewsletterSignupConfirmationResentEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGNUP_CONFIRMATION_RESENT_EVENT),
  payload: v.object({
    id: VO.NewsletterSignupId,
    email: VO.NewsletterSignupEmail,
    requestToken: VO.NewsletterSignupRequestToken,
    resend: tools.IntegerNonNegative,
  }),
});

export type NewsletterSignupConfirmationResentEventType = v.InferOutput<
  typeof NewsletterSignupConfirmationResentEvent
>;
