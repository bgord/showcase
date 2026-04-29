import type * as Showcase from "+showcase";

export const handleResourcePublicationCancelCommand =
  (repo: Showcase.Ports.ResourceRepositoryPort) =>
  async (command: Showcase.Commands.ResourcePublicationCancelCommandType) => {
    const resource = await repo.load(command.payload.id);
    command.revision.validate(resource.revision.value);
    resource.cancelPublication();
    await repo.save(resource);
  };
