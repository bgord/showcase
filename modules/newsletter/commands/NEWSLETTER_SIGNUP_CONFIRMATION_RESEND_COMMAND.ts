import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

// Stryker disable next-line StringLiteral
export const NEWSLETTER_SIGNUP_CONFIRMATION_RESEND_COMMAND = "NEWSLETTER_SIGNUP_CONFIRMATION_RESEND_COMMAND";

export const NewsletterSignupConfirmationResendCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGNUP_CONFIRMATION_RESEND_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: VO.NewsletterSignupId, requestToken: VO.NewsletterSignupRequestToken }),
});

export type NewsletterSignupConfirmationResendCommandType = v.InferOutput<
  typeof NewsletterSignupConfirmationResendCommand
>;
