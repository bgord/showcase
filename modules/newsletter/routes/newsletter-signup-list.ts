import express from "express";

import * as Repos from "../repositories";

export async function NewsletterSignupList(
  _request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const newsletterSignups = await Repos.NewsletterSignupRepository.list();

  return response.send(newsletterSignups);
}
