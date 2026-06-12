import * as bg from "@bgord/bun";
import type * as Showcase from "+showcase";
import { AudioDeleteCommand } from "../commands/AUDIO_DELETE_COMMAND";
import { PhotoDeleteCommand } from "../commands/PHOTO_DELETE_COMMAND";
import { VideoDeleteCommand } from "../commands/VIDEO_DELETE_COMMAND";
import { RESOURCE_DELETED_EVENT } from "../events/RESOURCE_DELETED_EVENT";
import { ResourceKindEnum } from "../value-objects/resource-kind-enum";

type AcceptedEvent = Showcase.Events.ResourceDeletedEventType;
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
      RESOURCE_DELETED_EVENT,
      deps.EventHandler.handle(this.onResourceDeletedEvent.bind(this)),
    );
  }
  // Stryker restore all

  async onResourceDeletedEvent(event: Showcase.Events.ResourceDeletedEventType) {
    if (event.payload.kind === ResourceKindEnum.photo) {
      const photo = await this.deps.PhotoRepository.load(event.payload.id);

      const command = bg.command(
        PhotoDeleteCommand,
        { revision: photo.revision, payload: { id: photo.id } },
        this.deps,
      );

      await this.deps.CommandBus.emit(command);
    }

    if (event.payload.kind === ResourceKindEnum.audio) {
      const audio = await this.deps.AudioRepository.load(event.payload.id);

      const command = bg.command(
        AudioDeleteCommand,
        { revision: audio.revision, payload: { id: audio.id } },
        this.deps,
      );

      await this.deps.CommandBus.emit(command);
    }

    if (event.payload.kind === ResourceKindEnum.video) {
      const video = await this.deps.VideoRepository.load(event.payload.id);

      const command = bg.command(
        VideoDeleteCommand,
        { revision: video.revision, payload: { id: video.id } },
        this.deps,
      );

      await this.deps.CommandBus.emit(command);
    }
  }
}
