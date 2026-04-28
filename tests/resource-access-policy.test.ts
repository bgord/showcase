import { describe, expect, spyOn, test } from "bun:test";
import * as Publishing from "+publishing";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

const admin = { isAdmin: true };
const regular = { isAdmin: false };

describe("ResourceAccessPolicy", async () => {
  const di = await bootstrap();

  const policy = new Publishing.OHQ.ResourceAccessPolicy({
    GetResourceQuery: di.Adapters.Publishing.GetResourceQuery,
  });

  test("check - admin - null", async () => {
    using _ = spyOn(di.Adapters.Publishing.GetResourceQuery, "execute").mockResolvedValue(null);

    expect(await policy.check(mocks.resourceId, admin)).toEqual(false);
  });

  test("check - admin - draft", async () => {
    using _ = spyOn(di.Adapters.Publishing.GetResourceQuery, "execute").mockResolvedValue(
      mocks.resourceDraft,
    );

    expect(await policy.check(mocks.resourceId, admin)).toEqual(true);
  });

  test("check - admin - published", async () => {
    using _ = spyOn(di.Adapters.Publishing.GetResourceQuery, "execute").mockResolvedValue(
      mocks.resourcePublished,
    );

    expect(await policy.check(mocks.resourceId, admin)).toEqual(true);
  });

  test("check - admin - scheduled", async () => {
    using _ = spyOn(di.Adapters.Publishing.GetResourceQuery, "execute").mockResolvedValue(
      mocks.resourceScheduled,
    );

    expect(await policy.check(mocks.resourceId, admin)).toEqual(true);
  });

  test("check - regular - null", async () => {
    using _ = spyOn(di.Adapters.Publishing.GetResourceQuery, "execute").mockResolvedValue(null);

    expect(await policy.check(mocks.resourceId, regular)).toEqual(false);
  });

  test("check - regular - draft", async () => {
    using _ = spyOn(di.Adapters.Publishing.GetResourceQuery, "execute").mockResolvedValue(
      mocks.resourceDraft,
    );

    expect(await policy.check(mocks.resourceId, regular)).toEqual(false);
  });

  test("check - regular - published", async () => {
    using _ = spyOn(di.Adapters.Publishing.GetResourceQuery, "execute").mockResolvedValue(
      mocks.resourcePublished,
    );

    expect(await policy.check(mocks.resourceId, regular)).toEqual(true);
  });

  test("check - regular - scheduled", async () => {
    using _ = spyOn(di.Adapters.Publishing.GetResourceQuery, "execute").mockResolvedValue(
      mocks.resourceScheduled,
    );

    expect(await policy.check(mocks.resourceId, regular)).toEqual(false);
  });
});
