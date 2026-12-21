import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as Showcase from "+showcase";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("ResourceManager", async () => {
  const di = await bootstrap();

  const ohs = new Showcase.Services.ResourceManager({
    ...di.Adapters.System,
    ...di.Tools,
    ResourceExistsQuery: di.Adapters.Showcase.ResourceExistsQuery,
    repo: di.Adapters.Showcase.ResourceRepository,
  });

  test("create - ResourceIsNotDuplicated", async () => {
    using _ = spyOn(di.Adapters.Showcase.ResourceExistsQuery, "execute").mockResolvedValue(true);
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");

    await bg.CorrelationStorage.run(
      mocks.correlationId,
      async () =>
        await expect(async () => ohs.create(mocks.resourceId, Showcase.VO.ResourceKindEnum.audio)).toThrow(
          Showcase.Invariants.ResourceIsNotDuplicated.error,
        ),
    );

    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("create", async () => {
    using _ = spyOn(di.Adapters.Showcase.ResourceExistsQuery, "execute").mockResolvedValue(false);
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      ohs.create(mocks.resourceId, Showcase.VO.ResourceKindEnum.audio),
    );

    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericResourceCreatedEvent]);
  });
});
