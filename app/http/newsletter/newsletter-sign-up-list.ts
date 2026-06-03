import type hono from "hono";
import type * as infra from "+infra";
import type * as Newsletter from "+newsletter";

type Dependencies = { ListNewsletterSignUpsQuery: Newsletter.Queries.ListNewsletterSignUps };

export const NewsletterSignUpList = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const list = await deps.ListNewsletterSignUpsQuery.execute();

  return c.json(list);
};
