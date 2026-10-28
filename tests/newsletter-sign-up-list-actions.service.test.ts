import { describe, expect, test } from "bun:test";
import * as Newsletter from "+newsletter";
import * as mocks from "./mocks";

describe("NewsletterSignUpListActions", () => {
  test("unconfirmed", () => {
    const actions = new Newsletter.Services.NewsletterSignUpListActions({
      status: Newsletter.VO.NewsletterSignUpStatusEnum.unconfirmed,
    });

    expect(actions.calculate()).toEqual({
      resend: mocks.actionAvailable,
      unsubscribe: mocks.actionUnavailable,
    });
  });

  test("active", () => {
    const actions = new Newsletter.Services.NewsletterSignUpListActions({
      status: Newsletter.VO.NewsletterSignUpStatusEnum.active,
    });

    expect(actions.calculate()).toEqual({
      resend: mocks.actionUnavailable,
      unsubscribe: mocks.actionAvailable,
    });
  });
});
