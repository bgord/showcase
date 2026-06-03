import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type hono from "hono";
import * as v from "valibot";
import type * as infra from "+infra";
import * as Newsletter from "+newsletter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Newsletter.Commands.NewsletterSignUpConfirmationResendCommandType>;
};

export const NewsletterSignupConfirmationResend =
  (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
    const revision = tools.Revision.fromWeakETag(c.get("WeakETag"));

    const newsletterSignupId = v.parse(Newsletter.VO.NewsletterSignUpId, c.req.param("newsletterSignupId"));
    const requestToken = v.parse(Newsletter.VO.NewsletterSignUpRequestToken, c.req.param("requestToken"));

    const command = bg.command(
      Newsletter.Commands.NewsletterSignUpConfirmationResendCommand,
      { revision, payload: { id: newsletterSignupId, requestToken } },
      deps,
    );

    await deps.CommandBus.emit(command);

    return new Response();
  };
