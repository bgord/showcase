import type * as Publishing from "+publishing";

export const handleResourcePublicationScheduleCommand =
  (repo: Publishing.Ports.ResourceRepositoryPort) =>
  async (command: Publishing.Commands.ResourcePublicationScheduleCommandType) => {
    const resource = await repo.load(command.payload.id);
    command.revision.validate(resource.revision.value);
    resource.schedulePublication(command.payload.scheduledFor);
    await repo.save(resource);
  };
