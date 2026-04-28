import type * as bg from "@bgord/bun";
import type * as Publishing from "+publishing";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  EventStore: bg.EventStorePort<Showcase.Aggregates.PhotoEventType>;
};

class PhotoRepositoryInternal implements Showcase.Ports.PhotoRepositoryPort {
  constructor(private readonly deps: Dependencies) {}

  async load(id: Publishing.VO.ResourceIdType): Promise<Showcase.Aggregates.Photo> {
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
