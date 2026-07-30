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
    const context = new bg.RequestContextHonoAdapter(c);
    const params = context.request.params();

    try {
      const newsletterSignUpId = v.parse(Newsletter.VO.NewsletterSignUpId, params["newsletterSignUpId"]);
      const requestToken = v.parse(Newsletter.VO.NewsletterSignUpRequestToken, params["requestToken"]);
      const revision = tools.Revision.fromWeakETag(context.middleware.weakETag());

      const command = bg.command(
        Newsletter.Commands.NewsletterSignUpUnsubscribeCommand,
        { revision, payload: { id: newsletterSignUpId, requestToken } },
        deps,
      );

      await deps.CommandBus.emit(command);

      return new Response("Unsubscribed from the newsletter.");
    } catch (error) {
      return new Response("Something went wrong.");
    }
  };
