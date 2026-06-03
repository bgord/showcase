import * as tools from "@bgord/tools";
import type * as v from "valibot";

export const NewsletterSignUpEmail = tools.Email;

export type NewsletterSignUpEmailType = v.InferOutput<typeof NewsletterSignUpEmail>;
