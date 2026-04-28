import type * as bg from "@bgord/bun";
import * as Publishing from "+publishing";

type Dependencies = {
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  ResourceExistsQuery: Publishing.Queries.ResourceExists;
  repo: Publishing.Ports.ResourceRepositoryPort;
};

export class ResourceManager {
  constructor(private readonly deps: Dependencies) {}

  async create(
    id: Publishing.VO.ResourceIdType,
    kind: Publishing.VO.ResourceKindEnum,
  ): Promise<Publishing.Aggregates.Resource> {
    const exists = await this.deps.ResourceExistsQuery.execute(id);
    Publishing.Invariants.ResourceIsNotDuplicated.enforce({ exists });

    const resource = Publishing.Aggregates.Resource.create(id, kind, this.deps);
    await this.deps.repo.save(resource);

    return resource;
  }
}
