import * as bg from "@bgord/bun";
import * as v from "valibot";

export const CampaignContent = v.object({ subject: bg.MailerSubject, body: bg.MailerContentHtml });

export type CampaignContentType = v.InferOutput<typeof CampaignContent>;
