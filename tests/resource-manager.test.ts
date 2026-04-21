import { describe, test, expect, spyOn } from "bun:test";
import * as bg from "@bgord/bun";
import * as mocks from "./mocks";
import * as Publishing from "+publishing";
import { bootstrap } from "+infra/bootstrap";

describe("ResourceManager", async () => {
  const di = await bootstrap();

  const ohs = new Publishing.OHS.ResourceManager({
    ...di.Adapters.System,
    ResourceExistsQuery: di.Adapters.Publishing.ResourceExistsQuery,
    repo: di.Adapters.Publishing.ResourceRepository,
  });

  test("create - ResourceIsNotDuplicated", async () => {
    using _ = spyOn(di.Adapters.Publishing.ResourceExistsQuery, "execute").mockResolvedValue(true);
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      expect(async () => ohs.create(mocks.resourceId, Publishing.VO.ResourceKindEnum.audio)).toThrow(
        Publishing.Invariants.ResourceIsNotDuplicated.error,
      ),
    );
    expect(eventStoreSave).not.toHaveBeenCalled();
  });

  test("create", async () => {
    using _ = spyOn(di.Adapters.Publishing.ResourceExistsQuery, "execute").mockResolvedValue(false);
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");

    await bg.CorrelationStorage.run(mocks.correlationId, async () =>
      ohs.create(mocks.resourceId, Publishing.VO.ResourceKindEnum.audio),
    );

    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericResourceCreatedEvent]);
  });
});
