import type * as Publishing from "+publishing";

export const handleResourcePublishCommand =
  (repo: Publishing.Ports.ResourceRepositoryPort) =>
  async (command: Publishing.Commands.ResourcePublishCommandType) => {
    const resource = await repo.load(command.payload.id);
    command.revision.validate(resource.revision.value);
    resource.publish();
    await repo.save(resource);
  };
