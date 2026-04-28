import type * as bg from "@bgord/bun";
import type * as Publishing from "+publishing";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  EventStore: bg.EventStorePort<Showcase.Aggregates.VideoEventType>;
};

class VideoRepositoryInternal implements Showcase.Ports.VideoRepositoryPort {
  constructor(private readonly deps: Dependencies) {}

  async load(id: Publishing.VO.ResourceIdType): Promise<Showcase.Aggregates.Video> {
    const history = await this.deps.EventStore.find(
      Showcase.Aggregates.Video.registry,
      Showcase.Aggregates.Video.getStream(id),
    );
    return Showcase.Aggregates.Video.build(id, history, this.deps);
  }

  async save(aggregate: Showcase.Aggregates.Video): Promise<void> {
    await this.deps.EventStore.save(aggregate.pullEvents());
  }
}

export function createVideoRepository(deps: Dependencies): Showcase.Ports.VideoRepositoryPort {
  return new VideoRepositoryInternal(deps);
}
