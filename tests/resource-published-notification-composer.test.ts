import { describe, expect, test } from "bun:test";
import * as Campaigns from "+campaigns";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("ResourcePublishedNotificationComposer", async () => {
  const di = await bootstrap();

  const composer = new Campaigns.Services.ResourcePublishedNotificationComposer();

  test("getShowcaseLink", () => {
    expect(composer["getShowcaseLink"](di.Env.BASE_URL, mocks.resourceId)).toEqual(
      `${di.Env.BASE_URL}#${mocks.resourceId}`,
    );
  });

  test("getUnsubscribeLink", () => {
    expect(composer["getUnsubscribeLink"](di.Env.BASE_URL, mocks.newsletterSignUp)).toEqual(
      `${di.Env.BASE_URL}/api/newsletter/${mocks.newsletterSignUp.id}/unsubscribe/${mocks.newsletterSignUp.requestToken}/${mocks.newsletterSignUp.revision}`,
    );
  });
});
