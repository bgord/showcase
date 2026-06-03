import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

// Stryker disable next-line StringLiteral
export const NEWSLETTER_SIGNUP_UNSUBSCRIBE_COMMAND = "NEWSLETTER_SIGNUP_UNSUBSCRIBE_COMMAND";

export const NewsletterSignupUnsubscribeCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGNUP_UNSUBSCRIBE_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: VO.NewsletterSignUpId, requestToken: VO.NewsletterSignUpRequestToken }),
});

export type NewsletterSignupUnsubscribeCommandType = v.InferOutput<typeof NewsletterSignupUnsubscribeCommand>;
