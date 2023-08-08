import express from "express";

import * as Repos from "../repositories";

export async function NewsletterSignupList(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const filters = Repos.NewsletterSignupFilter.parse(request.query);
  const newsletterSignups = await Repos.NewsletterSignupRepository.list(
    filters
  );

  return response.send(newsletterSignups);
}
