import express from "express";

import * as Newsletter from "../";

export async function NewsletterUnsubscribePage(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction,
) {
  const id = Newsletter.VO.NewsletterSignupId.parse(request.params.id);
  const requestToken = Newsletter.VO.NewsletterSignupRequestToken.parse(
    request.params.requestToken,
  );

  const newsletterSignup =
    await Newsletter.Aggregates.NewsletterSignup.build(id);

  try {
    await newsletterSignup.unsubscribe(requestToken);

    response.render("newsletter-unsubscribed", { success: true });
    return;
  } catch (error) {
    response.render("newsletter-unsubscribed", { error: true });
    return;
  }
}
