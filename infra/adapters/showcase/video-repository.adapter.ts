import type * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
  EventStore: bg.EventStorePort<Showcase.Aggregates.VideoEventType>;
};

class VideoRepositoryInternal implements Showcase.Ports.VideoRepositoryPort {
  constructor(private readonly deps: Dependencies) {}

  async load(id: Showcase.VO.ResourceIdType): Promise<Showcase.Aggregates.Video> {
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
