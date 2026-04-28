import * as tools from "@bgord/tools";
import type * as v from "valibot";

export const NewsletterSignupEmail = tools.Email;

export type NewsletterSignupEmailType = v.InferOutput<typeof NewsletterSignupEmail>;
