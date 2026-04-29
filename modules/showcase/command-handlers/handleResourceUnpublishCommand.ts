import type * as Showcase from "+showcase";

export const handleResourceUnpublishCommand =
  (repo: Showcase.Ports.ResourceRepositoryPort) =>
  async (command: Showcase.Commands.ResourceUnpublishCommandType) => {
    const resource = await repo.load(command.payload.id);
    command.revision.validate(resource.revision.value);
    resource.unpublish();
    await repo.save(resource);
  };
