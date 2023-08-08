import express from "express";

import * as Newsletter from "../";

export async function NewsletterSignupConfirm(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const id = Newsletter.VO.NewsletterSignupId.parse(request.params.id);
  const requestToken = Newsletter.VO.NewsletterSignupRequestToken.parse(
    request.params.requestToken
  );

  const newsletterSignup = await new Newsletter.Aggregates.NewsletterSignup(
    id
  ).build();

  await newsletterSignup.confirm(requestToken);

  return response.render("newsletter-signup-confirmation");
}
