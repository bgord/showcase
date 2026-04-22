import * as bg from "@bgord/bun";
import * as Publishing from "+publishing";
import * as Showcase from "+showcase";

type AcceptedEvent = Publishing.Events.ResourceDeletedEventType;
type AcceptedCommand = Showcase.Commands.PhotoDeleteCommandType;

type Dependencies = {
  EventBus: bg.EventBusPort<AcceptedEvent>;
  CommandBus: bg.CommandBusPort<AcceptedCommand>;
  Clock: bg.ClockPort;
  IdProvider: bg.IdProviderPort;
  EventHandler: bg.EventHandlerStrategy;
  PhotoRepository: Showcase.Ports.PhotoRepositoryPort;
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
  }
}
