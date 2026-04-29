import type * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

type Dependencies = {
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  ResourceExistsQuery: Showcase.Queries.ResourceExists;
  repo: Showcase.Ports.ResourceRepositoryPort;
};

export class ResourceManager {
  constructor(private readonly deps: Dependencies) {}

  async create(
    id: Showcase.VO.ResourceIdType,
    kind: Showcase.VO.ResourceKindEnum,
  ): Promise<Showcase.Aggregates.Resource> {
    const exists = await this.deps.ResourceExistsQuery.execute(id);
    Showcase.Invariants.ResourceIsNotDuplicated.enforce({ exists });

    const resource = Showcase.Aggregates.Resource.create(id, kind, this.deps);
    await this.deps.repo.save(resource);

    return resource;
  }
}
