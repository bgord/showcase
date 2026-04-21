import type * as bg from "@bgord/bun";
import * as Publishing from "+publishing";

type Dependencies = {
  repo: Publishing.Ports.ResourceRepositoryPort;
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  ResourceExistsQuery: Publishing.Queries.ResourceExists;
};

export const handleResourceCreateCommand =
  (deps: Dependencies) => async (command: Publishing.Commands.ResourceCreateCommandType) => {
    const exists = await deps.ResourceExistsQuery.execute(command.payload.id);

    Publishing.Invariants.ResourceIsNotDuplicated.enforce({ exists });

    const resource = Publishing.Aggregates.Resource.create(command.payload.id, command.payload.kind, deps);

    await deps.repo.save(resource);
  };
