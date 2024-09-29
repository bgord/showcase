import * as bg from "@bgord/node";
import { z } from "zod";

import * as VO from "./value-objects";
import { ResourceId } from "../publishing/value-objects/resource-id";

export const NEWSLETTER_SIGNUP_REQUESTED = "NEWSLETTER_SIGNUP_REQUESTED";
export const NewsletterSignupRequestedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(NEWSLETTER_SIGNUP_REQUESTED),
  version: z.literal(1),
  payload: VO.NewsletterSignup,
});
export type NewsletterSignupRequestedEventType = z.infer<
  typeof NewsletterSignupRequestedEvent
>;

export const NEWSLETTER_SIGNUP_CONFIRMED = "NEWSLETTER_SIGNUP_CONFIRMED";
export const NewsletterSignupConfirmedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(NEWSLETTER_SIGNUP_CONFIRMED),
  version: z.literal(1),
  payload: VO.NewsletterSignup.pick({ id: true, updatedAt: true }),
});
export type NewsletterSignupConfirmedEventType = z.infer<
  typeof NewsletterSignupConfirmedEvent
>;

export const NEWSLETTER_CONFIRMATION_EMAIL_SENT =
  "NEWSLETTER_CONFIRMATION_EMAIL_SENT";
export const NewsletterConfirmationEmailSentEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(NEWSLETTER_CONFIRMATION_EMAIL_SENT),
  version: z.literal(1),
  payload: VO.NewsletterSignup.pick({
    id: true,
    email: true,
    requestToken: true,
  }),
});
export type NewsletterConfirmationEmailSentEventType = z.infer<
  typeof NewsletterConfirmationEmailSentEvent
>;

export const NEWSLETTER_SIGNUP_UNSUBSCRIBED = "NEWSLETTER_SIGNUP_UNSUBSCRIBED";
export const NewsletterSignupUnsubscribedEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(NEWSLETTER_SIGNUP_UNSUBSCRIBED),
  version: z.literal(1),
  payload: VO.NewsletterSignup.pick({ id: true, updatedAt: true }),
});
export type NewsletterSignupUnsubscribedEventType = z.infer<
  typeof NewsletterSignupUnsubscribedEvent
>;

export const NEWSLETTER_SIGNUP_EXPIRED = "NEWSLETTER_SIGNUP_EXPIRED";
export const NewsletterSignupExpiredEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(NEWSLETTER_SIGNUP_EXPIRED),
  version: z.literal(1),
  payload: VO.NewsletterSignup.pick({ id: true, updatedAt: true }),
});
export type NewsletterSignupExpiredEventType = z.infer<
  typeof NewsletterSignupExpiredEvent
>;

export const NEWSLETTER_SCHEDULED = "NEWSLETTER_SCHEDULED";
export const NewsletterScheduledEvent = z.object({
  id: bg.Schema.UUID,
  createdAt: z.date().default(new Date()),
  stream: z.string().min(1),
  name: z.literal(NEWSLETTER_SCHEDULED),
  version: z.literal(1),
  payload: z.object({ resourceId: ResourceId }),
});
export type NewsletterScheduledEventType = z.infer<
  typeof NewsletterScheduledEvent
>;
