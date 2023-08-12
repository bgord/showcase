import express from "express";

import * as Newsletter from "../";

export async function NewsletterConfirmationEmailResend(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const id = Newsletter.VO.NewsletterSignupId.parse(request.params.id);

  const newsletterSignup = await new Newsletter.Aggregates.NewsletterSignup(
    id
  ).build();

  await newsletterSignup.resendConfirmationEmail();

  return response.status(200).send();
}
