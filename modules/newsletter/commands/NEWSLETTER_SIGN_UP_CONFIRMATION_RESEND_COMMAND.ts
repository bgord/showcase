import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

// Stryker disable next-line StringLiteral
export const NEWSLETTER_SIGN_UP_CONFIRMATION_RESEND_COMMAND = "NEWSLETTER_SIGNUP_CONFIRMATION_RESEND_COMMAND";

export const NewsletterSignUpConfirmationResendCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGN_UP_CONFIRMATION_RESEND_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: VO.NewsletterSignUpId, requestToken: VO.NewsletterSignUpRequestToken }),
});

export type NewsletterSignUpConfirmationResendCommandType = v.InferOutput<
  typeof NewsletterSignUpConfirmationResendCommand
>;
