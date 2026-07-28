import type * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
  EventStore: bg.EventStorePort<Showcase.Aggregates.ResourceEventType>;
};

class ResourceRepositoryPortInternal implements Showcase.Ports.ResourceRepositoryPort {
  constructor(private readonly deps: Dependencies) {}

  async load(id: Showcase.VO.ResourceIdType): Promise<Showcase.Aggregates.Resource> {
    const history = await this.deps.EventStore.find(
      Showcase.Aggregates.Resource.registry,
      Showcase.Aggregates.Resource.getStream(id),
    );
    return Showcase.Aggregates.Resource.build(id, history, this.deps);
  }

  async save(aggregate: Showcase.Aggregates.Resource): Promise<void> {
    await this.deps.EventStore.save(aggregate.pullEvents());
  }
}

export function createResourceRepository(deps: Dependencies): Showcase.Ports.ResourceRepositoryPort {
  return new ResourceRepositoryPortInternal(deps);
}
