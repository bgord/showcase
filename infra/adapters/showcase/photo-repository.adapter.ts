import type * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
  EventStore: bg.EventStorePort<Showcase.Aggregates.PhotoEventType>;
};

class PhotoRepositoryInternal implements Showcase.Ports.PhotoRepositoryPort {
  constructor(private readonly deps: Dependencies) {}

  async load(id: Showcase.VO.ResourceIdType): Promise<Showcase.Aggregates.Photo> {
    const history = await this.deps.EventStore.find(
      Showcase.Aggregates.Photo.registry,
      Showcase.Aggregates.Photo.getStream(id),
    );
    return Showcase.Aggregates.Photo.build(id, history, this.deps);
  }

  async save(aggregate: Showcase.Aggregates.Photo): Promise<void> {
    await this.deps.EventStore.save(aggregate.pullEvents());
  }
}

export function createPhotoRepository(deps: Dependencies): Showcase.Ports.PhotoRepositoryPort {
  return new PhotoRepositoryInternal(deps);
}
