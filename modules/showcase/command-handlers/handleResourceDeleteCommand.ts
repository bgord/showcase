import type * as Showcase from "+showcase";

export const handleResourceDeleteCommand =
  (repo: Showcase.Ports.ResourceRepositoryPort) =>
  async (command: Showcase.Commands.ResourceDeleteCommandType) => {
    const resource = await repo.load(command.payload.id);
    command.revision.validate(resource.revision.value);
    resource.delete();
    await repo.save(resource);
  };
