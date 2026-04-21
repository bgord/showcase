import type * as Publishing from "+publishing";

export const handleResourcePublicationCancelCommand =
  (repo: Publishing.Ports.ResourceRepositoryPort) =>
  async (command: Publishing.Commands.ResourcePublicationCancelCommandType) => {
    const resource = await repo.load(command.payload.id);
    command.revision.validate(resource.revision.value);
    resource.cancelPublication();
    await repo.save(resource);
  };
