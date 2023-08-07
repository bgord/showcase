import express from "express";

import * as Newsletter from "../";

export async function NewsletterSignupRequest(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const email = Newsletter.VO.NewsletterSignupEmail.parse(request.body.email);

  await Newsletter.Aggregates.NewsletterSignup.request(email);

  return response.status(200).send();
}
