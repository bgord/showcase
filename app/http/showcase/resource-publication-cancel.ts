import * as bg from "@bgord/bun";
import * as v from "valibot";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Showcase.Commands.ResourcePublicationCancelCommandType>;
};

export const ResourcePublicationCancel =
  (deps: Dependencies): bg.EndpointPort =>
  async (context) => {
    const params = context.request.params();

    const id = v.parse(Showcase.VO.ResourceId, params["resourceId"]);

    const command = bg.command(
      Showcase.Commands.ResourcePublicationCancelCommand,
      { revision: context.middleware.revision.fromWeakETag(), payload: { id } },
      deps,
    );

    await deps.CommandBus.emit(command);

    return new Response();
  };
