import type hono from "hono";
import type * as Newsletter from "+newsletter";
import type * as infra from "+infra";

type Dependencies = { ListNewsletterSignupsQuery: Newsletter.Queries.ListNewsletterSignups };

export const NewsletterSignupList = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const list = await deps.ListNewsletterSignupsQuery.execute();

  return c.json(list);
};
