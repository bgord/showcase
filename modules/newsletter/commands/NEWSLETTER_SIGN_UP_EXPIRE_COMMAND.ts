import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

// Stryker disable next-line StringLiteral
export const NEWSLETTER_SIGN_UP_EXPIRE_COMMAND = "NEWSLETTER_SIGN_UP_EXPIRE_COMMAND";

export const NewsletterSignUpExpireCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGN_UP_EXPIRE_COMMAND),
  revision: v.instance(tools.Revision),
  payload: v.object({ id: VO.NewsletterSignUpId }),
});

export type NewsletterSignUpExpireCommandType = v.InferOutput<typeof NewsletterSignUpExpireCommand>;
