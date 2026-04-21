import type * as Publishing from "+publishing";

export const handleResourceDeleteCommand =
  (repo: Publishing.Ports.ResourceRepositoryPort) =>
  async (command: Publishing.Commands.ResourceDeleteCommandType) => {
    const resource = await repo.load(command.payload.id);
    command.revision.validate(resource.revision.value);
    resource.delete();
    await repo.save(resource);
  };
