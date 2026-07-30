import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type hono from "hono";
import * as v from "valibot";
import type * as infra from "+infra";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Showcase.Commands.ResourcePublicationCancelCommandType>;
};

export const ResourcePublicationCancel = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const context = new bg.RequestContextHonoAdapter(c);
  const params = context.request.params();

  const resourceId = v.parse(Showcase.VO.ResourceId, params["resourceId"]);
  const revision = tools.Revision.fromWeakETag(context.middleware.weakETag());

  const command = bg.command(
    Showcase.Commands.ResourcePublicationCancelCommand,
    { revision, payload: { id: resourceId } },
    deps,
  );

  await deps.CommandBus.emit(command);

  return new Response();
};
