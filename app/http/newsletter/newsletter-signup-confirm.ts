import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type hono from "hono";
import * as v from "valibot";
import * as Newsletter from "+newsletter";
import type * as infra from "+infra";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Newsletter.Commands.NewsletterSignupConfirmCommandType>;
};

export const NewsletterSignupConfirm = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  try {
    const revision = tools.Revision.fromWeakETag(c.get("WeakETag"));

    const newsletterSignupId = v.parse(Newsletter.VO.NewsletterSignupId, c.req.param("newsletterSignupId"));
    const requestToken = v.parse(Newsletter.VO.NewsletterSignupRequestToken, c.req.param("requestToken"));

    const command = bg.command(
      Newsletter.Commands.NewsletterSignupConfirmCommand,
      { revision, payload: { id: newsletterSignupId, requestToken } },
      deps,
    );

    await deps.CommandBus.emit(command);

    return c.text("Newsletter signup successful.");
  } catch (error) {
    return c.text("Something went wrong.");
  }
};
