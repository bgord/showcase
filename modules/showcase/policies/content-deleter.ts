import * as bg from "@bgord/bun";
import * as Publishing from "+publishing";
import * as Showcase from "+showcase";

type AcceptedEvent = Publishing.Events.ResourceDeletedEventType;
type AcceptedCommand =
  | Showcase.Commands.PhotoDeleteCommandType
  | Showcase.Commands.AudioDeleteCommandType
  | Showcase.Commands.VideoDeleteCommandType;

type Dependencies = {
  EventBus: bg.EventBusPort<AcceptedEvent>;
  CommandBus: bg.CommandBusPort<AcceptedCommand>;
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  EventHandler: bg.EventHandlerStrategy;
  PhotoRepository: Showcase.Ports.PhotoRepositoryPort;
  AudioRepository: Showcase.Ports.AudioRepositoryPort;
  VideoRepository: Showcase.Ports.VideoRepositoryPort;
};

export class ContentDeleter {
  // Stryker disable all
  constructor(private readonly deps: Dependencies) {
    deps.EventBus.on(
      Publishing.Events.RESOURCE_DELETED_EVENT,
      deps.EventHandler.handle(this.onResourceDeletedEvent.bind(this)),
    );
  }
  // Stryker restore all

  async onResourceDeletedEvent(event: Publishing.Events.ResourceDeletedEventType) {
    if (event.payload.kind === Publishing.VO.ResourceKindEnum.photo) {
      const photo = await this.deps.PhotoRepository.load(event.payload.id);

      const command = bg.command(
        Showcase.Commands.PhotoDeleteCommand,
        { revision: photo.revision, payload: { id: photo.id } },
        this.deps,
      );

      await this.deps.CommandBus.emit(command);
    }

    if (event.payload.kind === Publishing.VO.ResourceKindEnum.audio) {
      const audio = await this.deps.AudioRepository.load(event.payload.id);

      const command = bg.command(
        Showcase.Commands.AudioDeleteCommand,
        { revision: audio.revision, payload: { id: audio.id } },
        this.deps,
      );

      await this.deps.CommandBus.emit(command);
    }

    if (event.payload.kind === Publishing.VO.ResourceKindEnum.video) {
      const video = await this.deps.VideoRepository.load(event.payload.id);

      const command = bg.command(
        Showcase.Commands.VideoDeleteCommand,
        { revision: video.revision, payload: { id: video.id } },
        this.deps,
      );

      await this.deps.CommandBus.emit(command);
    }
  }
}
