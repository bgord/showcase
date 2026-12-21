import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as VO from "+newsletter/value-objects";

export const NEWSLETTER_SIGN_UP_REQUEST_COMMAND = "NEWSLETTER_SIGN_UP_REQUEST_COMMAND";

export const NewsletterSignUpRequestCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(NEWSLETTER_SIGN_UP_REQUEST_COMMAND),
  payload: v.object({
    id: VO.NewsletterSignUpId,
    email: VO.NewsletterSignUpEmail,
    createdAt: tools.TimestampValue,
    requestToken: VO.NewsletterSignUpRequestToken,
  }),
});

export type NewsletterSignUpRequestCommandType = v.InferOutput<typeof NewsletterSignUpRequestCommand>;
