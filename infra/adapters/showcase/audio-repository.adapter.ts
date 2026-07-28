import type * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
  EventStore: bg.EventStorePort<Showcase.Aggregates.AudioEventType>;
};

class AudioRepositoryInternal implements Showcase.Ports.AudioRepositoryPort {
  constructor(private readonly deps: Dependencies) {}

  async load(id: Showcase.VO.ResourceIdType): Promise<Showcase.Aggregates.Audio> {
    const history = await this.deps.EventStore.find(
      Showcase.Aggregates.Audio.registry,
      Showcase.Aggregates.Audio.getStream(id),
    );
    return Showcase.Aggregates.Audio.build(id, history, this.deps);
  }

  async save(aggregate: Showcase.Aggregates.Audio): Promise<void> {
    await this.deps.EventStore.save(aggregate.pullEvents());
  }
}

export function createAudioRepository(deps: Dependencies): Showcase.Ports.AudioRepositoryPort {
  return new AudioRepositoryInternal(deps);
}
