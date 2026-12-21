import * as bg from "@bgord/bun";
import * as v from "valibot";

export const NewsletterSignUpId = v.pipe(bg.UUID, v.brand("NewsletterSignUpId"));

export type NewsletterSignUpIdType = v.InferOutput<typeof NewsletterSignUpId>;
