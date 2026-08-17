import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as Newsletter from "+newsletter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Newsletter.Commands.NewsletterSignUpConfirmCommandType>;
};

export const NewsletterSignUpConfirm =
  (deps: Dependencies): bg.EndpointPort =>
  async (context) => {
    const params = context.request.params();

    try {
      const newsletterSignUpId = v.parse(Newsletter.VO.NewsletterSignUpId, params["newsletterSignUpId"]);
      const requestToken = v.parse(Newsletter.VO.NewsletterSignUpRequestToken, params["requestToken"]);

      const command = bg.command(
        Newsletter.Commands.NewsletterSignUpConfirmCommand,
        {
          revision: context.middleware.revision.fromWeakETag(),
          payload: { id: newsletterSignUpId, requestToken },
        },
        deps,
      );

      await deps.CommandBus.emit(command);

      return new Response("Newsletter sign up successful.");
    } catch (error) {
      return new Response("Something went wrong.");
    }
  };
