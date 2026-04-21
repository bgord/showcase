import type * as bg from "@bgord/bun";
import * as Publishing from "+publishing";

type Dependencies = {
  repo: Publishing.Ports.ResourceRepositoryPort;
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  // TODO query?
};

export const handleResourceCreateCommand =
  (deps: Dependencies) => async (command: Publishing.Commands.ResourceCreateCommandType) => {
    const resource = Publishing.Aggregates.Resource.create(command.payload.id, command.payload.kind, deps);

    await deps.repo.save(resource);
  };
