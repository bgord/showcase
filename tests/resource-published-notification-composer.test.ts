import { describe, expect, test } from "bun:test";
import * as Campaigns from "+campaigns";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("ResourcePublishedNotificationComposer", async () => {
  const di = await bootstrap();

  const composer = new Campaigns.Services.ResourcePublishedNotificationComposer();

  test("getShowcaseLink", () => {
    expect(composer["getShowcaseLink"](di.Env.BASE_URL, mocks.resourceId)).toEqual(
      `https://showcase.bgord.me#${mocks.resourceId}`,
    );
  });

  test("getUnsubscribeLink", () => {
    expect(composer["getUnsubscribeLink"](di.Env.BASE_URL, mocks.newsletterSignup)).toEqual(
      `https://showcase.bgord.me/api/newsletter/${mocks.newsletterSignup.id}/unsubscribe/${mocks.newsletterSignup.requestToken}/${mocks.newsletterSignup.revision}`,
    );
  });
});
