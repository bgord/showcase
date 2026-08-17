import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as Newsletter from "+newsletter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Newsletter.Commands.NewsletterSignUpRequestCommandType>;
};

export const NewsletterSignUpRequest =
  (deps: Dependencies): bg.EndpointPort =>
  async (context) => {
    const body = await context.request.json();

    const id = v.parse(Newsletter.VO.NewsletterSignUpId, deps.IdProvider.generate());
    const requestToken = v.parse(Newsletter.VO.NewsletterSignUpRequestToken, deps.IdProvider.generate());
    const email = v.parse(Newsletter.VO.NewsletterSignUpEmail, body["email"]);
    const createdAt = deps.Clock.now().ms;

    const command = bg.command(
      Newsletter.Commands.NewsletterSignUpRequestCommand,
      { payload: { id, email, requestToken, createdAt } },
      deps,
    );

    await deps.CommandBus.emit(command);

    return new Response();
  };
