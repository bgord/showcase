import * as bg from "@bgord/bun";
import type hono from "hono";
import * as v from "valibot";
import type * as infra from "+infra";
import * as Newsletter from "+newsletter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Newsletter.Commands.NewsletterSignupRequestCommandType>;
};

export const NewsletterSignupRequest = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const body = await c.req.json();

  const email = v.parse(Newsletter.VO.NewsletterSignUpEmail, body.email);
  const newsletterSignupId = v.parse(Newsletter.VO.NewsletterSignUpId, deps.IdProvider.generate());
  const requestToken = v.parse(Newsletter.VO.NewsletterSignUpRequestToken, deps.IdProvider.generate());
  const createdAt = deps.Clock.now().ms;

  const command = bg.command(
    Newsletter.Commands.NewsletterSignupRequestCommand,
    { payload: { id: newsletterSignupId, email, requestToken, createdAt } },
    deps,
  );

  await deps.CommandBus.emit(command);

  return new Response();
};
