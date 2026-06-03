import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

export const NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT = "NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT";

export const NewsletterSignUpConfirmationResentEvent = v.object({
  ...bg.EventEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT),
  payload: v.object({
    id: VO.NewsletterSignupId,
    email: VO.NewsletterSignupEmail,
    requestToken: VO.NewsletterSignupRequestToken,
    resend: tools.IntegerNonNegative,
  }),
});

export type NewsletterSignUpConfirmationResentEventType = v.InferOutput<
  typeof NewsletterSignUpConfirmationResentEvent
>;
