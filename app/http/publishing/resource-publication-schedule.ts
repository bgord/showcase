import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type hono from "hono";
import * as v from "valibot";
import type * as infra from "+infra";
import * as Publishing from "+publishing";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Publishing.Commands.ResourcePublicationScheduleCommandType>;
};

export const ResourcePublicationSchedule = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const body = await c.req.json();
  const revision = tools.Revision.fromWeakETag(c.get("WeakETag"));

  const resourceId = v.parse(Publishing.VO.ResourceId, c.req.param("resourceId"));
  const scheduledFor = v.parse(tools.TimestampValue, body.scheduledFor);

  const command = bg.command(
    Publishing.Commands.ResourcePublicationScheduleCommand,
    { revision, payload: { id: resourceId, scheduledFor } },
    deps,
  );

  await deps.CommandBus.emit(command);

  return new Response();
};
