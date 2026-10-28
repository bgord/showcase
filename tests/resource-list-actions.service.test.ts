import { describe, expect, test } from "bun:test";
import * as Showcase from "+showcase";
import * as mocks from "./mocks";

describe("ResourceListActions", () => {
  test("draft", () => {
    const actions = new Showcase.Services.ResourceListActions({
      status: Showcase.VO.ResourceStatusEnum.draft,
    });

    expect(actions.calculate()).toEqual({
      publish: mocks.actionAvailable,
      schedule: mocks.actionAvailable,
      unpublish: mocks.actionUnavailable,
      cancel: mocks.actionUnavailable,
      delete: mocks.actionAvailable,
    });
  });

  test("published", () => {
    const actions = new Showcase.Services.ResourceListActions({
      status: Showcase.VO.ResourceStatusEnum.published,
    });

    expect(actions.calculate()).toEqual({
      publish: mocks.actionUnavailable,
      schedule: mocks.actionUnavailable,
      unpublish: mocks.actionAvailable,
      cancel: mocks.actionUnavailable,
      delete: mocks.actionUnavailable,
    });
  });

  test("scheduled", () => {
    const actions = new Showcase.Services.ResourceListActions({
      status: Showcase.VO.ResourceStatusEnum.scheduled,
    });

    expect(actions.calculate()).toEqual({
      publish: mocks.actionUnavailable,
      schedule: mocks.actionUnavailable,
      unpublish: mocks.actionUnavailable,
      cancel: mocks.actionAvailable,
      delete: mocks.actionUnavailable,
    });
  });
});
