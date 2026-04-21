import type * as bg from "@bgord/bun";
import * as Publishing from "+publishing";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  EventStore: bg.EventStorePort<Publishing.Aggregates.ResourceEventType>;
};

class ResourceRepositoryPortInternal implements Publishing.Ports.ResourceRepositoryPort {
  constructor(private readonly deps: Dependencies) {}

  async load(id: Publishing.VO.ResourceIdType): Promise<Publishing.Aggregates.Resource> {
    const history = await this.deps.EventStore.find(
      Publishing.Aggregates.Resource.registry,
      Publishing.Aggregates.Resource.getStream(id),
    );
    return Publishing.Aggregates.Resource.build(id, history, this.deps);
  }

  async save(aggregate: Publishing.Aggregates.Resource): Promise<void> {
    await this.deps.EventStore.save(aggregate.pullEvents());
  }
}

export function createResourceRepository(deps: Dependencies): Publishing.Ports.ResourceRepositoryPort {
  return new ResourceRepositoryPortInternal(deps);
}
