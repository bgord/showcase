import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Showcase.Commands.ResourcePublicationScheduleCommandType>;
};

export const ResourcePublicationSchedule =
  (deps: Dependencies): bg.EndpointPort =>
  async (context) => {
    const params = context.request.params();
    const body = await context.request.json();

    const id = v.parse(Showcase.VO.ResourceId, params["resourceId"]);
    const scheduledFor = v.parse(tools.TimestampValue, body["scheduledFor"]);

    const command = bg.command(
      Showcase.Commands.ResourcePublicationScheduleCommand,
      { revision: context.middleware.revision.fromWeakETag(), payload: { id, scheduledFor } },
      deps,
    );

    await deps.CommandBus.emit(command);

    return new Response();
  };
