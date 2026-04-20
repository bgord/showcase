import * as bg from "@bgord/bun";
import type hono from "hono";
import * as v from "valibot";
import * as Newsletter from "+newsletter";
import type * as infra from "+infra";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Newsletter.Commands.NewsletterSignupRequestCommandType>;
};

export const NewsletterSignupRequest = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const body = await c.req.json();

  const newsletterSignupId = v.parse(Newsletter.VO.NewsletterSignupId, deps.IdProvider.generate());
  const requestToken = v.parse(Newsletter.VO.NewsletterSignupRequestToken, deps.IdProvider.generate());
  const email = v.parse(Newsletter.VO.NewsletterSignupEmail, body.email);
  const createdAt = deps.Clock.now().ms;

  const command = bg.command(
    Newsletter.Commands.NewsletterSignupRequestCommand,
    { payload: { id: newsletterSignupId, email, requestToken, createdAt } },
    deps,
  );

  await deps.CommandBus.emit(command);

  return new Response();
};
