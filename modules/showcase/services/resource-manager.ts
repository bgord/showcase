import type * as bg from "@bgord/bun";
import type * as Showcase from "+showcase";
import { Resource } from "../aggregates/resource";
import { ResourceIsNotDuplicated } from "../invariants/resource-is-not-duplicated";

type Dependencies = {
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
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
    ResourceIsNotDuplicated.enforce({ exists });

    const resource = Resource.create(id, kind, this.deps);
    await this.deps.repo.save(resource);

    return resource;
  }
}
