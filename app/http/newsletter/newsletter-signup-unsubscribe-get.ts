import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type hono from "hono";
import * as v from "valibot";
import type * as infra from "+infra";
import * as Newsletter from "+newsletter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Newsletter.Commands.NewsletterSignupUnsubscribeCommandType>;
};

export const NewsletterSignupUnsubscribeGet =
  (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
    try {
      const revision = tools.Revision.fromWeakETag(c.get("WeakETag"));

      const newsletterSignupId = v.parse(Newsletter.VO.NewsletterSignupId, c.req.param("newsletterSignupId"));
      const requestToken = v.parse(Newsletter.VO.NewsletterSignupRequestToken, c.req.param("requestToken"));

      const command = bg.command(
        Newsletter.Commands.NewsletterSignupUnsubscribeCommand,
        { revision, payload: { id: newsletterSignupId, requestToken } },
        deps,
      );

      await deps.CommandBus.emit(command);

      return c.text("Unsubscribed from the newsletter.");
    } catch (error) {
      return c.text("Something went wrong.");
    }
  };
