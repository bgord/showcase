import type * as Publishing from "+publishing";

export const handleResourceUnpublishCommand =
  (repo: Publishing.Ports.ResourceRepositoryPort) =>
  async (command: Publishing.Commands.ResourceUnpublishCommandType) => {
    const resource = await repo.load(command.payload.id);
    command.revision.validate(resource.revision.value);
    resource.unpublish();
    await repo.save(resource);
  };
