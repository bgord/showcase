import * as bg from "@bgord/bun";
import * as v from "valibot";

export const NewsletterSignupId = v.pipe(bg.UUID, v.brand("NewsletterSignupId"));

export type NewsletterSignupIdType = v.InferOutput<typeof NewsletterSignupId>;
