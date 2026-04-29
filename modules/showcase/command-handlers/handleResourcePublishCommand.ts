import type * as Showcase from "+showcase";

export const handleResourcePublishCommand =
  (repo: Showcase.Ports.ResourceRepositoryPort) =>
  async (command: Showcase.Commands.ResourcePublishCommandType) => {
    const resource = await repo.load(command.payload.id);
    command.revision.validate(resource.revision.value);
    resource.publish();
    await repo.save(resource);
  };
