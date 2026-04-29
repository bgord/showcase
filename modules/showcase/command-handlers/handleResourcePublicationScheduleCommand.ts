import type * as Showcase from "+showcase";

export const handleResourcePublicationScheduleCommand =
  (repo: Showcase.Ports.ResourceRepositoryPort) =>
  async (command: Showcase.Commands.ResourcePublicationScheduleCommandType) => {
    const resource = await repo.load(command.payload.id);
    command.revision.validate(resource.revision.value);
    resource.schedulePublication(command.payload.scheduledFor);
    await repo.save(resource);
  };
