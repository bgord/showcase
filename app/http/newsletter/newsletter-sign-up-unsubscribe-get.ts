import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type hono from "hono";
import * as v from "valibot";
import type * as infra from "+infra";
import * as Newsletter from "+newsletter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Newsletter.Commands.NewsletterSignUpUnsubscribeCommandType>;
};

export const NewsletterSignUpUnsubscribeGet =
  (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
    try {
      const revision = tools.Revision.fromWeakETag(c.get("WeakETag"));

      const newsletterSignUpId = v.parse(Newsletter.VO.NewsletterSignUpId, c.req.param("newsletterSignUpId"));
      const requestToken = v.parse(Newsletter.VO.NewsletterSignUpRequestToken, c.req.param("requestToken"));

      const command = bg.command(
        Newsletter.Commands.NewsletterSignUpUnsubscribeCommand,
        { revision, payload: { id: newsletterSignUpId, requestToken } },
        deps,
      );

      await deps.CommandBus.emit(command);

      return c.text("Unsubscribed from the newsletter.");
    } catch (error) {
      return c.text("Something went wrong.");
    }
  };
