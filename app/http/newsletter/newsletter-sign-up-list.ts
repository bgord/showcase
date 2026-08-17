import type * as bg from "@bgord/bun";
import type * as Newsletter from "+newsletter";

type Dependencies = { ListNewsletterSignUpsQuery: Newsletter.Queries.ListNewsletterSignUps };

export const NewsletterSignUpList =
  (deps: Dependencies): bg.EndpointPort =>
  async () => {
    const list = await deps.ListNewsletterSignUpsQuery.execute();

    return Response.json(list);
  };
