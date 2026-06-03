import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Newsletter from "+newsletter";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("NewsletterSignup", async () => {
  const di = await bootstrap();

  test("build new aggregate", () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [],
      di.Adapters.System,
    );

    expect(newsletterSignup.pullEvents()).toEqual([]);
  });

  test("request", async () => {
    using _ = spyOn(tools.Revision.prototype, "next").mockImplementation(() => mocks.revision);

    await bg.CorrelationStorage.run(mocks.correlationId, () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.request(
        mocks.newsletterSignupId,
        mocks.newsletterSignupEmail,
        mocks.T0.ms,
        mocks.newsletterSignupRequestToken,
        di.Adapters.System,
      );

      expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignupRequestedEvent]);
    });
  });

  test("confirm", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [mocks.GenericNewsletterSignupRequestedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () =>
      newsletterSignup.confirm(mocks.newsletterSignupRequestToken),
    );

    expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignupConfirmedEvent]);
  });

  test("confirm - NewsletterSignupIsUnconfirmed - draft", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.confirm(mocks.anotherNewsletterSignupRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignupIsUnconfirmed.error,
    );
  });

  test("confirm - NewsletterSignupIsUnconfirmed - active", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [mocks.GenericNewsletterSignupRequestedEvent, mocks.GenericNewsletterSignupConfirmedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.confirm(mocks.newsletterSignupRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignupIsUnconfirmed.error,
    );
  });

  test("confirm - NewsletterSignupRequestTokenMatches", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [mocks.GenericNewsletterSignupRequestedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.confirm(mocks.anotherNewsletterSignupRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignupRequestTokenMatches.error,
    );
  });

  test("confirm - NewsletterSignupRequestTokenIsActive", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [mocks.GenericNewsletterSignupRequestedInactiveEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.confirm(mocks.newsletterSignupRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignupRequestTokenIsActive.error,
    );
  });

  test("unsubscribe", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [mocks.GenericNewsletterSignupRequestedEvent, mocks.GenericNewsletterSignupConfirmedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () =>
      newsletterSignup.unsubscribe(mocks.newsletterSignupRequestToken),
    );

    expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignupUnsubscribedEvent]);
  });

  test("unsubscribe - NewsletterSignupIsActive - draft", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.unsubscribe(mocks.newsletterSignupRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignupIsActive.error,
    );
  });

  test("unsubscribe - NewsletterSignupIsActive - unconfirmed", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [mocks.GenericNewsletterSignupRequestedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.unsubscribe(mocks.newsletterSignupRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignupIsActive.error,
    );
  });

  test("unsubscribe - NewsletterSignupRequestTokenMatches", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [mocks.GenericNewsletterSignupRequestedInactiveEvent, mocks.GenericNewsletterSignupConfirmedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.unsubscribe(mocks.anotherNewsletterSignupRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignupRequestTokenMatches.error,
    );
  });

  test("resend", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [mocks.GenericNewsletterSignupRequestedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () =>
      newsletterSignup.resend(mocks.newsletterSignupRequestToken),
    );

    expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignupConfirmationResentEvent]);
  });

  test("resend - at the limit", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [
        mocks.GenericNewsletterSignupRequestedEvent,
        ...tools.repeat(mocks.GenericNewsletterSignupConfirmationResentEvent, 2),
      ],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () =>
      newsletterSignup.resend(mocks.newsletterSignupRequestToken),
    );

    expect(newsletterSignup.pullEvents()).toEqual([
      mocks.GenericNewsletterSignupConfirmationResentAtTheLimitEvent,
    ]);
  });

  test("NewsletterSignupIsUnconfirmed - draft", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.resend(mocks.newsletterSignupRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignupIsUnconfirmed.error,
    );
  });

  test("NewsletterSignupIsUnconfirmed - active", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [mocks.GenericNewsletterSignupRequestedEvent, mocks.GenericNewsletterSignupConfirmedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.resend(mocks.newsletterSignupRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignupIsUnconfirmed.error,
    );
  });

  test("NewsletterSignupRequestTokenMatches", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [mocks.GenericNewsletterSignupRequestedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.resend(mocks.anotherNewsletterSignupRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignupRequestTokenMatches.error,
    );
  });

  test("NewsletterSignupConfirmationResendCap", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [
        mocks.GenericNewsletterSignupRequestedEvent,
        ...tools.repeat(mocks.GenericNewsletterSignupConfirmationResentEvent, 3),
      ],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.resend(mocks.newsletterSignupRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignupConfirmationResendCap.error,
    );
  });

  test("expire", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [mocks.GenericNewsletterSignupRequestedInactiveEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => newsletterSignup.expire());

    expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignupExpiredEvent]);
    expect(newsletterSignup["status"]).toEqual(Newsletter.VO.NewsletterSignupStatusEnum.draft);
  });

  test("expire - NewsletterSignupIsUnconfirmed - draft", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.expire()).toThrow(
      Newsletter.Invariants.NewsletterSignupIsUnconfirmed.error,
    );
  });

  test("expire - NewsletterSignupIsUnconfirmed - active", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [mocks.GenericNewsletterSignupRequestedEvent, mocks.GenericNewsletterSignupConfirmedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.expire()).toThrow(
      Newsletter.Invariants.NewsletterSignupIsUnconfirmed.error,
    );
  });

  test("expire - NewsletterSignupRequestTokenIsExpired", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignupId,
      [mocks.GenericNewsletterSignupRequestedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.expire()).toThrow(
      Newsletter.Invariants.NewsletterSignupRequestTokenIsExpired.error,
    );
  });
});
