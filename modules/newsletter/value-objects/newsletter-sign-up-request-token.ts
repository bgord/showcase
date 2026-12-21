import * as bg from "@bgord/bun";
import * as v from "valibot";

export const NewsletterSignUpRequestToken = v.pipe(bg.UUID, v.brand("NewsletterSignUpRequestToken"));

export type NewsletterSignUpRequestTokenType = v.InferOutput<typeof NewsletterSignUpRequestToken>;
