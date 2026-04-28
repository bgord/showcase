import * as bg from "@bgord/bun";
import * as v from "valibot";

// Stryker disable next-line StringLiteral
export const NewsletterSignupRequestToken = v.pipe(bg.UUID, v.brand("NewsletterSignupRequestToken"));

export type NewsletterSignupRequestTokenType = v.InferOutput<typeof NewsletterSignupRequestToken>;
